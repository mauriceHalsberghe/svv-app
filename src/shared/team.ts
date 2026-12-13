import {
  animals,
  appearanceForAvatar,
  colors,
  objects,
  type AvatarAppearance,
  type AvatarIds,
} from './Avatar/avatarOptions'

export interface Team {
  id: string // e.g. "purple-mouse-hat"
  avatar: AvatarIds // language-independent ids
  appearance: AvatarAppearance // hex color + svg file names, ready for <Avatar />
  label: string // Dutch display text, e.g. "paars muis met hoed"
}

/** Parses "<color>-<animal>-<object>" (language-independent ids). Returns null if invalid. */
export function parseTeam(id: string | null): Team | null {
  if (!id) return null
  const [colorId, animalId, objectId, ...rest] = id.toLowerCase().split('-')
  if (rest.length > 0) return null

  const color = colors.find((c) => c.id === colorId)
  const animal = animals.find((a) => a.id === animalId)
  const object = objects.find((o) => o.id === objectId)
  if (!color || !animal || !object) return null

  const avatar: AvatarIds = { color: color.id, animal: animal.id, object: object.id }

  return {
    id: `${color.id}-${animal.id}-${object.id}`,
    avatar,
    appearance: appearanceForAvatar(avatar),
    // Same format as the box: "<color> <animal> met <item>", lowercase
    label: `${color.name} ${animal.name} met ${object.name}`.toLowerCase(),
  }
}