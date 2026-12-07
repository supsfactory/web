import { tlUi } from '@/product/dictionary/tl-ui'
import { tlProduct } from '@/product/dictionary/tl-product'
import { mergeDict } from '@/product/dictionary/merge'
import { type Dict } from './en'

const _tl = mergeDict(tlUi as Record<string, unknown>, tlProduct as Record<string, unknown>)

export const tl: Dict = _tl as Dict
