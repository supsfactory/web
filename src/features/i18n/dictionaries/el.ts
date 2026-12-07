import { elUi } from '@/product/dictionary/el-ui'
import { elProduct } from '@/product/dictionary/el-product'
import { mergeDict } from '@/product/dictionary/merge'
import { type Dict } from './en'

const _el = mergeDict(elUi as Record<string, unknown>, elProduct as Record<string, unknown>)

export const el: Dict = _el as Dict
