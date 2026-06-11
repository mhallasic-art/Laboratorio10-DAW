import { Component } from '@angular/core';

@Component({
  selector: 'app-game',
  imports: [],
  templateUrl: './game.html',
  styleUrl: './game.css'
})

export class Game {

palabras=[
'ANGULAR',
'PROGRAMACION',
'SISTEMAS',
'JAVASCRIPT'
];

palabra='';

letra='';

letras:string[]=[];

errores=0;

constructor(){
this.nuevoJuego();
}

nuevoJuego(){

this.palabra=
this.palabras[
Math.floor(
Math.random()
*this.palabras.length
)];

this.letras=[];

this.errores=0;

}

intentar(){

const l=
this.letra
.toUpperCase();

if(!l)return;

if(
this.palabra.includes(l)
){

this.letras.push(l);

}
else{

this.errores++;

}

this.letra='';

}

mostrar(){

return this.palabra
.split('')
.map(
x=>
this.letras.includes(x)
?x
:'_'
)
.join(' ');

}

}