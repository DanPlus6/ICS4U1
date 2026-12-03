import { Character } from "./Character";

export class Pig extends Character {
    protected override readonly speed: number = 8;

    constructor(
        x: number, y: number, w: number, h: number,
        speed: number, theta: number
    ) {
        super(x,y,w,h,speed,theta);
    }

    public override move(x: number, y: number): void {
        
    }

    public override speak(): void {
        console.log('oink');
    }
}
