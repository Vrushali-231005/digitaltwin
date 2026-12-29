import { useMemo } from 'react'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'

// Poly Haven ships PBR sets as diff / nor_gl / arm (AO+Rough+Metal packed in
// one RGB texture). We only ever need map + normalMap + roughness/metalness -
// aoMap needs a second UV channel our procedural geometry doesn't have, so we
// skip it rather than fake uv2 everywhere.
export function usePbr(slug, { repeat = [1, 1], anisotropy = 8 } = {}) {
  const [map, normalMap, arm] = useTexture([
    `/textures/${slug}/diff.jpg`,
    `/textures/${slug}/nor.jpg`,
    `/textures/${slug}/arm.jpg`,
  ])

  return useMemo(() => {
    for (const tex of [map, normalMap, arm]) {
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping
      tex.repeat.set(repeat[0], repeat[1])
      tex.anisotropy = anisotropy
      tex.needsUpdate = true
    }
    map.colorSpace = THREE.SRGBColorSpace
    return { map, normalMap, roughnessMap: arm, metalnessMap: arm }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [map, normalMap, arm, repeat[0], repeat[1], anisotropy])
}

export const COLORS = {
  galvanized: '#b9c0c6',
  steelDark: '#5a6268',
  porcelain: '#8a8f78',
  porcelainDark: '#6b6f5a',
  conductor: '#3a3a3d',
  concrete: '#9c9a92',
  transformerTank: '#3f5a4a',
  transformerTankAlt: '#4a5560',
  rust: '#8a5a3c',
  copper: '#b57a4a',
  buildingWall: '#cfc9bd',
  roof: '#5c4a42',
  glass: '#9fd3e8',
}
