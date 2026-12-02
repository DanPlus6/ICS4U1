/**
* The mathematical representation of a GameObject.
* It does not include the graphical representation of the GameObject - like images, etc.
* This class is intended to be inherited to set the underlying stats and data.
*/
export class GameObject {
    protected _x: number;
    protected _y: number = 0;
    protected _width: number = 0;
    protected _height: number = 0;

    public get x(): number { return this._x; }
    public get y(): number { return this._y; }
    public get width(): number { return this._width; }
    public get height(): number { return this._height; }

    protected constructor(x: number, y: number, width: number, height: number) {
        this._x = x;
        this._y = y;
        this._width = width;
        this._height = height;
    }
}
