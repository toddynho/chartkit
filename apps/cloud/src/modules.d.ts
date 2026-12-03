declare module "*.wasm" {
  const value: WebAssembly.Module;
  export default value;
}

declare module "@resvg/resvg-wasm/index_bg.wasm" {
  const value: WebAssembly.Module;
  export default value;
}

declare module "*.ttf" {
  const value: ArrayBuffer;
  export default value;
}

declare module "*.js.txt" {
  const value: string;
  export default value;
}
