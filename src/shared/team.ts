import { animals, colors, objects, type AnimalOption, type ColorOption, type ObjectOption } from './Avatar/avatarOptions'

export interface Team {
  id: string // e.g. "purple-mouse-hat"
  color: ColorOption
  animal: AnimalOption
  object: ObjectOption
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

  return {
    id: `${color.id}-${animal.id}-${object.id}`,
    color,
    animal,
    object,
    // Same format as the box: "<color> <animal> met <item>", lowercase
    label: `${color.label} ${animal.label} met ${object.label}`.toLowerCase(),
  }
}
