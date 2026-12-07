import { test, expect } from 'vitest'
import { enUi, esUi, frUi, deUi, itUi, ptUi, nlUi, svUi, noUi, plUi, daUi, fiUi, trUi, roUi, huUi, arUi, jaUi, koUi, elUi, thUi, hrUi, tlUi, skUi, bgUi, slUi, srUi, idUi, heUi, msUi, ltUi, lvUi, etUi, enProduct, esProduct, frProduct, deProduct, itProduct, ptProduct, nlProduct, svProduct, noProduct, plProduct, daProduct, fiProduct, trProduct, roProduct, huProduct, arProduct, jaProduct, koProduct, elProduct, thProduct, hrProduct, tlProduct, skProduct, bgProduct, slProduct, srProduct, idProduct, heProduct, msProduct, ltProduct, lvProduct, etProduct } from '@/product/dictionary'

function flatKeys(value: unknown, prefix = ''): string[] {
  if (value === null || typeof value !== 'object') return [prefix]
  const out: string[] = []
  for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
    const path = prefix ? `${prefix}.${k}` : k
    if (typeof v === 'object' && v !== null) out.push(...flatKeys(v, path))
    else out.push(path)
  }
  return out
}

function keyParity(en: Record<string, unknown>, other: Record<string, unknown>, label: string) {
  const a = flatKeys(en).sort()
  const b = flatKeys(other).sort()
  const missing = a.filter((k) => !b.includes(k))
  const extra = b.filter((k) => !a.includes(k))
  expect(missing, `${label}: keys missing vs en`).toEqual([])
  expect(extra, `${label}: keys added that en does not have`).toEqual([])
}

test('ui dictionaries: es/fr/de/it/pt/nl/sv/no/pl/da/fi keep exact key parity with en', () => {
  keyParity(enUi, esUi, 'esUi')
  keyParity(enUi, frUi, 'frUi')
  keyParity(enUi, deUi, 'deUi')
  keyParity(enUi, itUi, 'itUi')
  keyParity(enUi, ptUi, 'ptUi')
  keyParity(enUi, nlUi, 'nlUi')
  keyParity(enUi, svUi, 'svUi')
  keyParity(enUi, noUi, 'noUi')
  keyParity(enUi, plUi, 'plUi')
  keyParity(enUi, daUi, 'daUi')
  keyParity(enUi, fiUi, 'fiUi')
  keyParity(enUi, trUi, 'trUi')
  keyParity(enUi, roUi, 'roUi')
  keyParity(enUi, huUi, 'huUi')
  keyParity(enUi, arUi, 'arUi')
  keyParity(enUi, jaUi, 'jaUi')
  keyParity(enUi, koUi, 'koUi')
  keyParity(enUi, elUi, 'elUi')
  keyParity(enUi, thUi, 'thUi')
  keyParity(enUi, hrUi, 'hrUi')
  keyParity(enUi, tlUi, 'tlUi')
  keyParity(enUi, skUi, 'skUi')
  keyParity(enUi, bgUi, 'bgUi')
  keyParity(enUi, slUi, 'slUi')
  keyParity(enUi, srUi, 'srUi')
  keyParity(enUi, idUi, 'idUi')
  keyParity(enUi, heUi, 'heUi')
  keyParity(enUi, msUi, 'msUi')
  keyParity(enUi, ltUi, 'ltUi')
  keyParity(enUi, lvUi, 'lvUi')
  keyParity(enUi, etUi, 'etUi')
})

test('product dictionaries: es/fr/de/it/pt/nl/sv/no/pl/da/fi keep exact key parity with en', () => {
  keyParity(enProduct, esProduct, 'esProduct')
  keyParity(enProduct, frProduct, 'frProduct')
  keyParity(enProduct, deProduct, 'deProduct')
  keyParity(enProduct, itProduct, 'itProduct')
  keyParity(enProduct, ptProduct, 'ptProduct')
  keyParity(enProduct, nlProduct, 'nlProduct')
  keyParity(enProduct, svProduct, 'svProduct')
  keyParity(enProduct, noProduct, 'noProduct')
  keyParity(enProduct, plProduct, 'plProduct')
  keyParity(enProduct, daProduct, 'daProduct')
  keyParity(enProduct, fiProduct, 'fiProduct')
  keyParity(enProduct, trProduct, 'trProduct')
  keyParity(enProduct, roProduct, 'roProduct')
  keyParity(enProduct, huProduct, 'huProduct')
  keyParity(enProduct, arProduct, 'arProduct')
  keyParity(enProduct, jaProduct, 'jaProduct')
  keyParity(enProduct, koProduct, 'koProduct')
  keyParity(enProduct, elProduct, 'elProduct')
  keyParity(enProduct, thProduct, 'thProduct')
  keyParity(enProduct, hrProduct, 'hrProduct')
  keyParity(enProduct, tlProduct, 'tlProduct')
  keyParity(enProduct, skProduct, 'skProduct')
  keyParity(enProduct, bgProduct, 'bgProduct')
  keyParity(enProduct, slProduct, 'slProduct')
  keyParity(enProduct, srProduct, 'srProduct')
  keyParity(enProduct, idProduct, 'idProduct')
  keyParity(enProduct, heProduct, 'heProduct')
  keyParity(enProduct, msProduct, 'msProduct')
  keyParity(enProduct, ltProduct, 'ltProduct')
  keyParity(enProduct, lvProduct, 'lvProduct')
  keyParity(enProduct, etProduct, 'etProduct')
})