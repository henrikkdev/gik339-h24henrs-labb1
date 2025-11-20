{
  var x = 1;
  console.log(x);
}
{
  let y = 2;
  console.log(y);
}
{
  const z = 3;
  console.log(z);
}
console.log(x);

/* UPPGIFT 2:
   1. Ingen variabel fungerade innan blocket, därför att variabeln inte var deklarerad då.
   Variabeln 'var' var den enda som fungerade efter blocket.
   'const' och 'let' fungerade endast i blocket.

   2. Man kan inte skriva ut värdet av variabeln x innan blocket då variabeln inte har ett deklarerat värde då.
   Men det går att skriva ut värdet när man använder console.log() i blocket.
   Den enda variabeln som går att skriva ut utanför blocket är den av typen var.
*/

console.log(3 == "3");
console.log(3 === "3");
console.log(NaN == NaN);
console.log(undefined === undefined);
console.log(undefined == null);
console.log(undefined === null);
console.log(undefined == false);
console.log(undefined == true);
console.log(undefined === false);
console.log(undefined ? "truthy" : "falsy");

/* UPPGIFT 3: 
   1. "==" är en lös jämförelse där javascript försöker att göra om värdena till samma typ innan jämförelsen,
      "===" är en strikt jämförelse där både värdet och datatypen måste vara samma för att det ska bli true.

   2. När ett uttryck står för sig själv eller när den används som parameter i en if-sats så omvandlar javascript 
      det till true eller false beroende på om värdet räknas som truthy eller falsy.

   3. NaN står för "Not-a-Number", och betyder att värdet inte är ett giltigt tal.
      undefined betyder att den saknar värde.
      null betyder att den inte har ett värde.
*/
const name = "Henrik";

function greet(name) {
  return "Hej " + name;
}

const greetArrow = (name) => "Hej " + name;

const greetExpr = function (name) {
  return "Hej " + name;
};

console.log(greet(name));
console.log(greetArrow("Linus"));
console.log(greetExpr("Bodil"));

/* UPPGIFT 4:
   1. Funktionsdeklaration
      Ordet function, namn på funktionen, parenteser (med ev. parametrar inuti) följt av måsvingar med funktionens innehåll 
      function x(y){}

      Funktionsuttryck
      Variabel med funktionen som värde 
      const x = function() {}

      Arrowfunktioner
      Funktionsuttryck där värdet består av parenteser med ev. parametrar inuti följt av en pil, 
      följt av måsvingar med funktionens innehåll  
      const x = () => {}

      Jag valde mig av funtionsdeklarationen eftersom den var mest lik de funktioner som jag tidigare skapat i c#.

   2. Endast funktionsdeklarationen kan anropas innan den är skapad.
      Funktionsuttrycket och arrowfunktionen kan enbart anropas efter funktionerna har skapats.

   3. Om man ändrar variabeln "name" utanför funktionen så påverkar det enbart det värdet som ligger i den variabeln, inte i funktionen
      Om man istället ändrar parametern name inuti funktionen så påverkas enbart det innanför funtionen.

   4. Parameter = platsen/titeln för värdet i funktionen
      Argument = värdet du skickar in
      Variabel = en lagringsplats för värden
*/
