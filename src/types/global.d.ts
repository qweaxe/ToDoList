/**
 * 全局类型补丁
 *
 * 背景：@types/node（undici-types）的 web-globals 会把全局 Response 合并为
 * undici.Response，其 json() 返回 Promise<unknown>，导致所有前端 hooks 中
 * `await res.json()` 后直接访问属性全部报 TS18046/TS2339。
 *
 * 本声明恢复 DOM 标准行为（json(): Promise<any>），与 lib.dom 一致。
 */
interface Body {
  json(): Promise<any>;
}
