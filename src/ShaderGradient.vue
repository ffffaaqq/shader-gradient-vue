<script setup lang="ts">
import { applyPureReactInVue } from 'veaury'
import { ShaderGradient, ShaderGradientCanvas } from '@shadergradient/react'

const ReactGradient = applyPureReactInVue(ShaderGradient)
const ReactCanvas = applyPureReactInVue(ShaderGradientCanvas)

defineProps<{
  // Mesh
  type?: 'plane' | 'sphere' | 'waterPlane'
  animate?: 'on' | 'off'
  uTime?: number
  uSpeed?: number
  uStrength?: number
  uDensity?: number
  uFrequency?: number
  uAmplitude?: number
  positionX?: number
  positionY?: number
  positionZ?: number
  rotationX?: number
  rotationY?: number
  rotationZ?: number
  color1?: string
  color2?: string
  color3?: string
  reflection?: number
  wireframe?: boolean
  shader?: string
  // Range
  range?: 'enabled' | 'disabled'
  rangeStart?: number
  rangeEnd?: number
  // Loop
  loop?: 'on' | 'off'
  loopDuration?: number
  // Camera
  cAzimuthAngle?: number
  cPolarAngle?: number
  cDistance?: number
  cameraZoom?: number
  // Light
  lightType?: '3d' | 'env'
  brightness?: number
  envPreset?: 'city' | 'dawn' | 'lobby'
  // Grain
  grain?: 'on' | 'off'
  grainBlending?: number
  // Control
  control?: 'query' | 'props'
  urlString?: string
  // Other
  zoomOut?: boolean
  toggleAxis?: boolean
  hoverState?: string
  enableTransition?: boolean
}>()
</script>

<template>
  <ReactCanvas>
    <ReactGradient v-bind="$props" />
  </ReactCanvas>
</template>
