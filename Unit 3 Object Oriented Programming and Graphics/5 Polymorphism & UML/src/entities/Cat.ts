import { Character } from "./Character";

export class Cat extends Character {
    protected override readonly speed: number = 16;

    constructor(
        x: number, y: number, w: number, h: number,
        speed: number, theta: number
    ) {
        super(x,y,w,h,speed,theta);
    }

    public override speak(): void {
        console.log('meow');
    }
}
