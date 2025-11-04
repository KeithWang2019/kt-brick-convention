/**
 * 对话框模式组件约定
 */
export interface IKtDialog<T, Y, U> {
  open(p: T): Promise<U>;
  close(p: Y): Promise<U>;
}
