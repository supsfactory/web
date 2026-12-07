import { etUi } from '@/product/dictionary/et-ui'
import { etProduct } from '@/product/dictionary/et-product'
import { mergeDict } from '@/product/dictionary/merge'
import { type Dict } from './en'

const _et = mergeDict(etUi as Record<string, unknown>, etProduct as Record<string, unknown>)

export const et: Dict = _et as Dict
