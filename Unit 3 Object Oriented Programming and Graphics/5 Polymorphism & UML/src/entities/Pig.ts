import { Character } from "./Character";

export class Pig extends Character {
    constructor(
        x: number, y: number, w: number, h: number,
        speed: number, theta: number
    ) {
        super(x,y,w,h,speed,theta);
    }
}
