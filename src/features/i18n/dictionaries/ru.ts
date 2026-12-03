import { ruUi } from '@/product/dictionary/ru-ui'
import { ruProduct } from '@/product/dictionary/ru-product'
import { mergeDict } from '@/product/dictionary/merge'
import { type Dict } from './en'

const _ru = mergeDict(ruUi as Record<string, unknown>, ruProduct as Record<string, unknown>)

export const ru: Dict = _ru as Dict
