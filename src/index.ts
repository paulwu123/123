import { effect, execute, minecraft, objective, sel } from "mcfn.ts";

let kill_count = objective('minecraft.killed:minecraft.zombie')
let death_count = objective('deathCount')
let rage_level = objective('dummy')

minecraft.tick(() => {
    execute.as(sel('@a')).at(sel('@s')).run(() => {
        let self = sel('@s')
        let player_kill_count = kill_count.get(self)
        let player_death_count = death_count.get(self)
        let player_rage_level = rage_level.get(self)
        execute.if(player_death_count.ge(1)).run(() => {
            player_death_count.reset()
            player_rage_level.reset()
        })
        execute.if(player_kill_count.ge(1)).run(() => {
            player_kill_count.reset()
            execute.if(player_rage_level.lt(200)).run(() => {
                player_rage_level.addby(1)
            }, true)
        })
        for (let i = 1; i <= 200; i++) {
            execute.if(player_rage_level.eq(i)).run(() => {
                effect.give(self, 'strength', 1, i - 1)
            }, true)
        }
        
    })
})