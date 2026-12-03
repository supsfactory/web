import { enUi } from '@/product/dictionary/en-ui'
import { enProduct } from '@/product/dictionary/en-product'
import { mergeDict } from '@/product/dictionary/merge'

const _en = mergeDict(enUi as Record<string, unknown>, enProduct as Record<string, unknown>)

export const en = _en as typeof enUi & typeof enProduct

type Widen<T> = T extends string ? string : { [K in keyof T]: Widen<T[K]> }
export type Dict = Widen<typeof en>
