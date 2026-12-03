import { Character } from "./Character";

export class Unicorn extends Character {
    protected override readonly speed: number = 10;
    private readonly tp: number;

    constructor(
        x: number, y: number, w: number, h: number,
        speed: number, theta: number, tp: number
    ) {
        super(x,y,w,h,speed,theta);

        this.tp = tp;
    }

    public override speak(): void {
        console.log('hocus pocus');
    }

    public override move(x: number, y: number): void {
        const distX: number = x - this.x;
        const distY: number = y - this.y;

        this.theta = Math.atan2(distY, distX);

        while (this.x != x && this.y != y) {
            this.x += this.speed * Math.cos(this.theta);
            this.y += this.speed * Math.sin(this.theta);
            
            if (Math.sqrt((x-this.x)**2 + (y-this.y)**2) < this.tp) {
                this.x = x;
                this.y = y;
                break;
            }
        }
    }
}
