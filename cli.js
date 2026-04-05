#!/usr/bin/env node
/**
 * VGC Team Templates CLI
 * Usage: node cli.js [--list | --template <n> | --archetype <name>]
 */

const templates = [
  {
    id: 1,
    name: 'Miraidon Electric Terrain',
    archetype: 'hyperoffense',
    core: ['Miraidon', 'Flutter Mane'],
    difficulty: 3,
    pokemon: ['Miraidon', 'Flutter Mane', 'Incineroar', 'Amoonguss', 'Iron Hands', 'Tornadus'],
    strategy: 'Hadron Engine auto-sets Electric Terrain, activates Flutter Mane Quark Drive. Overwhelming special offense with Volt Switch pivoting.'
  },
  {
    id: 2,
    name: 'Koraidon Sun Offense',
    archetype: 'sun',
    core: ['Koraidon', 'Incineroar'],
    difficulty: 2,
    pokemon: ['Koraidon', 'Incineroar', 'Flutter Mane', 'Tornadus', 'Rillaboom', 'Amoonguss'],
    strategy: "Orichalcum Pulse sets permanent Harsh Sun, boosting Collision Course and Fire-type partners."
  },
  {
    id: 3,
    name: 'Kyogre Rain',
    archetype: 'rain',
    core: ['Kyogre', 'Incineroar'],
    difficulty: 2,
    pokemon: ['Kyogre', 'Incineroar', 'Tornadus', 'Flutter Mane', 'Rillaboom', 'Amoonguss'],
    strategy: "Drizzle auto-sets rain, boosting Water Spout to extreme damage at full HP."
  },
  {
    id: 4,
    name: 'Trick Room Ursaluna',
    archetype: 'trick-room',
    core: ['Porygon2', 'Ursaluna'],
    difficulty: 2,
    pokemon: ['Porygon2', 'Ursaluna', 'Cresselia', 'Dondozo', 'Incineroar', 'Amoonguss'],
    strategy: "Porygon2 sets Trick Room with Eviolite bulk. Ursaluna + Guts (Flame Orb) becomes one of the strongest attackers in the format."
  },
  {
    id: 5,
    name: 'Calyrex-Shadow Rider Offense',
    archetype: 'hyperoffense',
    core: ['Calyrex-SR', 'Incineroar'],
    difficulty: 3,
    pokemon: ['Calyrex-SR', 'Incineroar', 'Flutter Mane', 'Tornadus', 'Rillaboom', 'Amoonguss'],
    strategy: "Astral Barrage + Fake Out pressure from Incineroar enables Calyrex-SR to sweep through teams."
  },
  {
    id: 6,
    name: 'Tailwind Offensive',
    archetype: 'tailwind',
    core: ['Tornadus', 'Flutter Mane'],
    difficulty: 2,
    pokemon: ['Tornadus', 'Flutter Mane', 'Koraidon', 'Incineroar', 'Rillaboom', 'Amoonguss'],
    strategy: "Tailwind doubles speed for 4 turns, enabling frail glass cannons to outspeed and KO before taking hits."
  },
]

const args = process.argv.slice(2)
const stars = n => '⭐'.repeat(n)

if (args.includes('--list')) {
  console.log('\nVGC Team Templates — Regulation G:')
  console.log('='.repeat(60))
  templates.forEach(t => {
    console.log(`  #${t.id} ${t.name.padEnd(30)} [${t.archetype}] ${stars(t.difficulty)}`)
    console.log(`     Core: ${t.core.join(' + ')}`)
    console.log()
  })
} else if (args.includes('--template')) {
  const idx = args.indexOf('--template')
  const id = parseInt(args[idx + 1] || '1', 10)
  const t = templates.find(x => x.id === id)
  if (!t) { console.log(`Template #${id} not found.`); process.exit(1) }
  console.log(`\nTemplate #${t.id}: ${t.name}`)
  console.log('='.repeat(60))
  console.log(`Archetype:  ${t.archetype}`)
  console.log(`Difficulty: ${stars(t.difficulty)}`)
  console.log(`Core:       ${t.core.join(' + ')}`)
  console.log(`Roster:     ${t.pokemon.join(', ')}`)
  console.log(`\nStrategy:`)
  console.log(`  ${t.strategy}`)
  console.log('\nSee README.md for full EV spreads and move sets.')
} else if (args.includes('--archetype')) {
  const idx = args.indexOf('--archetype')
  const arch = (args[idx + 1] || '').toLowerCase()
  const filtered = templates.filter(t => t.archetype === arch)
  if (!filtered.length) {
    console.log(`No templates for archetype: ${arch}`)
    console.log(`Available: ${[...new Set(templates.map(t => t.archetype))].join(', ')}`)
    process.exit(1)
  }
  console.log(`\nTemplates for archetype: ${arch}`)
  filtered.forEach(t => {
    console.log(`  #${t.id} ${t.name} | Core: ${t.core.join(' + ')}`)
  })
} else {
  console.log('Usage: node cli.js [--list | --template <n> | --archetype <name>]')
  console.log('\nExamples:')
  console.log('  node cli.js --list')
  console.log('  node cli.js --template 4')
  console.log('  node cli.js --archetype trick-room')
}
