import { esUi } from '@/product/dictionary/es-ui'
import { esProduct } from '@/product/dictionary/es-product'
import { mergeDict } from '@/product/dictionary/merge'
import { type Dict } from './en'

const _es = mergeDict(esUi as Record<string, unknown>, esProduct as Record<string, unknown>)

export const es: Dict = _es as Dict
