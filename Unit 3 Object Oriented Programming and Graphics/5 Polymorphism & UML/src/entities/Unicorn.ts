import { Character } from "./Character";

export class Unicorn extends Character {
    constructor(
        x: number, y: number, w: number, h: number,
        speed: number, theta: number
    ) {
        super(x,y,w,h,speed,theta);
    }

    public override speak(): void {
        console.log('hocus pocus');
    }
}
