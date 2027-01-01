// An image that the bundler takes along gives its address.
declare module "*.webp" {
  const src: string;
  export default src;
}
