import { idUi } from '@/product/dictionary/id-ui'
import { idProduct } from '@/product/dictionary/id-product'
import { mergeDict } from '@/product/dictionary/merge'
import { type Dict } from './en'

const _id = mergeDict(idUi as Record<string, unknown>, idProduct as Record<string, unknown>)

export const id: Dict = _id as Dict
