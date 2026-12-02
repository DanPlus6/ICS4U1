import { Character } from './Character.ts';

export class Player extends Character {
    constructor(
        x: number, y: number, w: number, h: number,
        spd: number, theta: number
    ) {
        super(x,y,w,h,spd,theta);
    }
}
