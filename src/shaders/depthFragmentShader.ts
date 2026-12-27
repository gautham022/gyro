export const depthVertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`
export const depthFragmentShader = `
uniform sampler2D map;
uniform sampler2D depthMap;
uniform float intensity;
varying vec2 vUv;
void main() {
  vec4 color = texture2D(map, vUv);
  float d = texture2D(depthMap, vUv).r;
  gl_FragColor = color;
}
`
