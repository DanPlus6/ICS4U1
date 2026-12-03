/**
* The mathematical representation of a GameObject.
* It does not include the graphical representation of the GameObject - like images, etc.
* This class is intended to be inherited to set the underlying stats and data.
*/
export class GameObject {
    protected x: number;
    protected y: number = 0;
    protected w: number = 0;
    protected h: number = 0;

    public get getX(): number { return this.x; }
    public get getY(): number { return this.y; }
    public get getW(): number { return this.w; }
    public get getH(): number { return this.h; }

    protected constructor(x: number, y: number, w: number, h: number) {
        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;
    }
}
