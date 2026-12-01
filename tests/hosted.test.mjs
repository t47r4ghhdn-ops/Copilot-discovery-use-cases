import assert from 'node:assert/strict';
import { test } from 'node:test';
import { resolve } from 'node:path';
import { rolldown } from 'rolldown';
import * as XLSX from 'xlsx';

async function loadSource(path, env = {}) {
  const bundle = await rolldown({
    input: resolve(path),
    platform: 'browser',
    transform: { define: { 'import.meta.env': JSON.stringify(env) } },
  });
  try {
    const { output } = await bundle.generate({ format: 'esm' });
    return await import(`data:text/javascript;base64,${Buffer.from(output[0].code).toString('base64')}`);
  } finally {
    await bundle.close();
  }
}

test('hosted authentication does not depend on SharePoint or silently disable with missing configuration', async () => {
  for (const clientId of ['', '00000000-0000-0000-0000-000000000001']) {
    const { authEnabled } = await loadSource('src\\config.ts', {
      MODE: 'production', PROD: true, VITE_ENTRA_CLIENT_ID: clientId,
    });
    assert.equal(authEnabled, true);
  }
  const { authEnabled } = await loadSource('src\\config.ts', { MODE: 'share', PROD: true });
  assert.equal(authEnabled, false);
});

test('hosted repository keeps existing browser drafts and saves without any network calls', async () => {
  const { createWorkshop } = await loadSource('src\\lib\\factory.ts');
  const draft = createWorkshop();
  const key = 'unisystems.copilot-discovery.sp-cache.v1';
  const store = new Map([[key, JSON.stringify([draft])]]);
  const previousStorage = globalThis.localStorage;
  const previousFetch = globalThis.fetch;
  globalThis.localStorage = {
    getItem: (name) => store.get(name) ?? null,
    setItem: (name, value) => store.set(name, value),
  };
  globalThis.fetch = () => { throw new Error('Unexpected network request'); };
  try {
    const { workshopRepository } = await loadSource('src\\services\\storage\\index.ts', { MODE: 'production', PROD: true });
    assert.deepEqual(await workshopRepository.get(draft.id), draft);
    draft.customer.companyName = 'Excel-only customer';
    await workshopRepository.save(draft);
    assert.equal((await workshopRepository.list())[0].customer.companyName, 'Excel-only customer');
    assert.equal(JSON.parse(store.get(key))[0].customer.companyName, 'Excel-only customer');
    await workshopRepository.remove(draft.id);
    assert.deepEqual(await workshopRepository.list(), []);
  } finally {
    globalThis.localStorage = previousStorage;
    globalThis.fetch = previousFetch;
  }
});

test('Excel reports serialize and reopen with all five sheets and customer data', async () => {
  const { createWorkshop } = await loadSource('src\\lib\\factory.ts');
  const { buildWorkbook } = await loadSource('src\\services\\export\\excelExport.ts');
  const draft = createWorkshop();
  draft.customer.companyName = 'Excel-only customer';
  const workbook = XLSX.read(XLSX.write(buildWorkbook(draft), { type: 'buffer', bookType: 'xlsx' }));
  assert.deepEqual(workbook.SheetNames, ['Summary', 'Customer Profile', 'Business Areas', 'Use Cases', 'Readiness']);
  assert.equal(workbook.Sheets['Customer Profile'].B2.v, draft.customer.companyName);
  assert.equal(workbook.Sheets.Summary.B3.v, draft.customer.companyName);
});
