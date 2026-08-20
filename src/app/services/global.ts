import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class Global {
    public static isAuthenticated: boolean = false;

    constructor() { }
}
