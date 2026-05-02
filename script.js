//world constant
var deg = Math.PI/180;

function player(x,y,z,rx,ry){
	this.x = x;
	this.y = y;
	this.z = z;
	this.rx = rx;
	this.ry = ry;
	this.vy = 5;
}

//rectangleArray
//define the arrrays of levels
var mapArray = new Array();
var coinsArray = new Array();
var keysArray = new Array();
var finishArray = new Array();
var startArray = new Array();



//the 1st level
mapArray[0] = [
	[0,0,-1000,0,0,0,2000,200,"Patterns/wall1.png"],//front wall
	[0,0,1000,0,0,0,2000,200,"#F0C0FF"],// back wall
	[1000,0,0,0,90,0,2000,200,"#F0C0FF"],// right wall
	[-1000,0,0,0,90,0,2000,200,"#F0C0FF"],//left wall
	[0,100,0,90,0,0,2000,2000,"#666666"],//ground
	
	[0,0,-1000,0,0,0,83,180,"Patterns/door.png"], 

	[0,0,-800,0,0,0,1600,200,"#c300ffff"], // front inner wall
	[0,0,800,0,0,0,1600,200,"#4e1b5eff"], //back inner wall
	[800,0,0,0,90,0,1600,200,"#785f80ff"], //right inner wall
	[-800,0,0,0,90,0,1600,200,"#6c008dff"],//left inner wall
	[0,0,-700,45,0,0,200,200*Math.sqrt(2),"#ff0000ff"] //ramp
]

coinsArray[0] = [
	[300,30,-500,0,0,0,50,50,"#FFFF00",50,20],
	[-300,30,800,0,0,0,50,50,"#FFFF00",50,20],
	[-100,30,-200,0,0,0,50,50,"#FFFF00",50,20]
]

keysArray[0] = [
	[900,30,900,0,0,0,50,50,"#FF0000",50,20],
	[100,30,-400,0,0,0,50,50,"#FF0000",50,20],
	[-300,30,200,0,0,0,50,50,"#FF0000",50,20],
]
finishArray[0] = [
	[900,100,-900,90,0,0,200,200,"Patterns/sonic-portal.gif"]
]

startArray[0] = [
	[-900,0,-900,0,0]
]

//the 2nd level
mapArray[1] = [
	[0,0,-1000,0,0,0,2000,200,"Patterns/wall1.png"],//front wall
	[0,0,1000,0,0,0,2000,200,"#00ffbfff"],// back wall
	[1000,0,0,0,90,0,2000,200,"#00ffbfff"],// right wall
	[-1000,0,0,0,90,0,2000,200,"#00ffbfff"],//left wall
	[0,100,0,90,0,0,2000,2000,"#2a3d38ff"],//ground
	
	[0,0,-1000,0,0,0,83,180,"Patterns/door.png"], 

	[0,0,-800,0,0,0,1600,200,"#1eff00ff"], // front inner wall
	[0,0,800,0,0,0,1600,200,"#68d35aff"], //back inner wall
	[800,0,0,0,90,0,1600,200,"#419936ff"], //right inner wall
	[-800,0,0,0,90,0,1600,200,"#21a510ff"],//left inner wall
	[0,0,-700,45,0,0,200,200*Math.sqrt(2),"#eeff00ff"] //ramp
]
		
coinsArray[1] = [
	[300,30,-500,0,0,0,50,50,"#FFFF00",50,20],
	[-300,30,800,0,0,0,50,50,"#FFFF00",50,20],
	[-100,30,-200,0,0,0,50,50,"#FFFF00",50,20]
]

keysArray[1] = [
	[900,30,900,0,0,0,50,50,"#FF0000",50,20],
	[100,30,-400,0,0,0,50,50,"#FF0000",50,20],
	[-300,30,200,0,0,0,50,50,"#FF0000",50,20],
]
finishArray[1] = [
	[900,100,-900,90,0,0,200,200,"Patterns/sonic-portal.gif"]
]

startArray[1] = [
	[-900,0,-900,0,0]
]

//3rd level
mapArray[2] = [    
	[0,0,-1000,0,0,0,2000,200,"#c300ffff"], //front wall
    [0,0,1000,0,0,0,2000,200,"#c300ffff"], //back wall
    [1000,0,0,0,90,0,2000,200,"#c300ffff"], //right wall
    [-1000,0,0,0,90,0,2000,200,"#c300ffff"], //left wall
    [0,100,0,90,0,0,2000,2000,"#000ffff1",0.5], // ground

    [0,0,-1000,0,0,0,83,180,"#55555555"],

    [-800,0,900,0,0,0,400,200,"#c300fff4"],
    [-600,0,750,0,90,0,300,200,"#c300fff4"],
    [-750,0,600,0,0,0,300,200,"#c300fff4"],
    [-900,0,700,0,90,0,200,200,"#c300fff4"],
    [-850,0,800,0,0,0,100,200,"#c300fff4"],
    [-800,0,750,0,90,0,100,200,"#c300fff4"],
    [-700,0,700,0,0,0,200,200,"#c300fff4"],
    [-850,0,400,0,0,0,300,200,"#c300fff4"],
    [-800,0,300,0,0,0,400,200,"#c300fff4"],
    [-600,0,400,0,90,0,200,200,"#c300fff4"],
    [-650,0,500,0,0,0,100,200,"#c300fff4"],
    [-700,0,450,0,90,0,100,200,"#c300fff4"],
    [-500,0,400,0,90,0,200,200,"#c300fff4"],
    [-400,0,400,0,90,0,200,200,"#c300fff4"],
    [-450,0,300,0,0,0,100,200,"#c300fff4"],
    [-450,0,500,0,0,0,100,200,"#c300fff4"],
    [-700,0,200,0,0,0,400,200,"#c300fff4"],
    [-800,0,100,0,0,0,200,200,"#c300fff4"],
    [-900,0,150,0,90,0,100,200,"#c300fff4"],
    [-700,0,150,0,90,0,100,200,"#c300fff4"],
    [-700,0,0,0,0,0,400,200,"#c300fff4"],
    [-500,0,-150,0,90,0,500,200,"#c300fff4"],
    [-750,0,-200,0,0,0,300,200,"#c300fff4"],
    [-900,0,-100,0,90,0,200,200,"#c300fff4"],
    [-600,0,-100,0,90,0,200,200,"#c300fff4"],
    [-450,0,100,0,0,0,100,200,"#c300fff4"],
    [-400,0,50,0,90,0,100,200,"#c300fff4"],
    [-150,0,0,0,0,0,500,200,"#c300fff4"],
    [-100,0,-100,0,0,0,600,200,"#c300fff4"],
    [-300,0,900,0,0,0,400,200,"#c300fff4"],
    [250,0,900,0,0,0,500,200,"#c300fff4"],
    [800,0,900,0,0,0,400,200,"#c300fff4"],
    [-500,0,750,0,90,0,300,200,"#c300fff4"],
    [-400,0,700,0,90,0,200,200,"#c300fff4"],
    [-450,0,600,0,0,0,100,200,"#c300fff4"],
    [-200,0,800,0,0,0,400,200,"#c300fff4"],
    [100,0,850,0,90,0,100,200,"#c300fff4"],
    [250,0,800,0,0,0,300,200,"#c300fff4"],
    [500,0,750,0,90,0,300,200,"#c300fff4"],
    [400,0,600,0,0,0,200,200,"#c300fff4"],
    [0,0,750,0,90,0,100,200,"#c300fff4"],
    [100,0,700,0,0,0,200,200,"#c300fff4"],
    [200,0,600,0,90,0,200,200,"#c300fff4"],
    [350,0,500,0,0,0,300,200,"#c300fff4"],
    [400,0,700,0,0,0,200,200,"#c300fff4"],
    [300,0,650,0,90,0,100,200,"#c300fff4"],
    [-300,0,400,0,90,0,600,200,"#c300fff4"],
    [-100,0,550,0,90,0,300,200,"#c300fff4"],
    [-200,0,400,0,0,0,200,200,"#c300fff4"],
    [-200,0,700,0,0,0,200,200,"#c300fff4"],
    [-200,0,300,0,0,0,200,200,"#c300fff4"],
    [-200,0,100,0,0,0,200,200,"#c300fff4"],
    [-100,0,200,0,90,0,200,200,"#c300fff4"],
    [0,0,350,0,90,0,500,200,"#c300fff4"],
    [100,0,350,0,90,0,500,200,"#c300fff4"],
    [50,0,100,0,0,0,100,200,"#c300fff4"],
    [50,0,600,0,0,0,100,200,"#c300fff4"],
    [200,0,-100,0,90,0,1000,200,"#c300fff4"],
    [350,0,400,0,0,0,300,200,"#c300fff4"],
    [500,0,150,0,90,0,500,200,"#c300fff4"],
    [900,0,800,0,0,0,200,200,"#c300fff4"],
    [900,0,500,0,0,0,200,200,"#c300fff4"],
    [800,0,650,0,90,0,300,200,"#c300fff4"],
    [700,0,600,0,90,0,400,200,"#c300fff4"],
    [600,0,550,0,90,0,500,200,"#c300fff4"],
    [650,0,800,0,0,0,100,200,"#c300fff4"],
    [800,0,400,0,0,0,200,200,"#c300fff4"],
    [900,0,300,0,90,0,200,200,"#c300fff4"],
    [700,0,200,0,0,0,400,200,"#c300fff4"],
    [700,0,0,0,0,0,200,200,"#c300fff4"],
    [800,0,-100,0,0,0,200,200,"#c300fff4"],
    [800,0,-400,0,0,0,400,200,"#c300fff4"],
    [800,0,-400,0,0,0,400,200,"#c300fff4"],
    [850,0,-200,0,0,0,300,200,"#c300fff4"],
    [600,0,-200,0,90,0,400,200,"#c300fff4"],
    [900,0,0,0,90,0,200,200,"#c300fff4"],
    [850,0,100,0,0,0,100,200,"#c300fff4"],
    [800,0,50,0,90,0,100,200,"#c300fff4"],
    [400,0,50,0,90,0,500,200,"#c300fff4f"],
    [300,0,200,0,90,0,200,200,"#c300fff4"],
    [300,0,-100,0,90,0,200,200,"#c300fff4"],
    [350,0,0,0,0,0,100,200,"#c300fff4"],
    [250,0,100,0,0,0,100,200,"#c300fff4"],
    [250,0,300,0,0,0,100,200,"#c300fff4"],
    [450,0,-200,0,0,0,300,200,"#c300fff4"],
    [400,0,-300,0,0,0,200,200,"#c300fff4"],
    [400,0,-500,0,0,0,200,200,"#c300fff4"],
    [300,0,-400,0,90,0,200,200,"#c300fff4"],
    [500,0,-450,0,90,0,300,200,"#c300fff4"],
    [550,0,-600,0,0,0,700,200,"#c300fff4"],
    [500,0,-700,0,0,0,800,200,"#c300fff4"],
    [350,0,-800,0,0,0,1300,200,"#c300fff4"],
    [-650,0,-800,0,0,0,500,200,"#c300fff4"],
    [-700,0,-900,0,0,0,600,200,"#c300fff4"],
    [-400,0,-500,0,0,0,1000,200,"#c300fff4"],
    [-550,0,-400,0,0,0,100,200,"#c300fff4"],
    [-600,0,-350,0,90,0,100,200,"#c300fff4"],
    [-800,0,-300,0,0,0,400,200,"#c300fff4"],
    [-100,0,-200,0,0,0,600,200,"#c300fff4"],
    [-200,0,-300,0,0,0,600,200,"#c300fff4"],
    [100,0,-400,0,90,0,200,200,"#c300fff4"],
    [100,0,-650,0,90,0,100,200,"#c300fff4"],
    [-400,0,-150,0,90,0,100,200,"#c300fff4"],
    [-800,0,-600,0,0,0,200,200,"#c300fff4"],
    [-900,0,-700,0,90,0,200,200,"#c300fff4"],
    [-600,0,-650,0,90,0,100,200,"#c300fff4"],
    [-700,0,-650,0,90,0,100,200,"#c300fff4"],
    [-650,0,-700,0,0,0,100,200,"#c300fff4"],
    [-300,0,-700,0,90,0,200,200,"#c300fff4"],
    [0,0,-700,0,90,0,200,200,"#c300fff4"],
    [-150,0,-600,0,0,0,300,200,"#c300fff4"],
    [250,0,-900,0,0,0,300,200,"#c300fff4"],
    [600,0,-900,0,0,0,200,200,"#c300fff4"],
    [900,0,-900,0,0,0,200,200,"#c300fff4"],
    [-400,0,-950,0,90,0,100,200,"#c300fff4"],
    [800,0,-850,0,90,0,100,200,"#c300fff4"],
    [700,0,-950,0,90,0,100,200,"#c300fff4"],
    [500,0,-950,0,90,0,100,200,"#c300fff4"],
    [400,0,-850,0,90,0,100,200,"#c300fff4"],
    [100,0,-850,0,90,0,100,200,"#c300fff4"],
    [-400,0,-650,0,90,0,300,200,"#c300fff4"],
    [750,0,-500,0,0,0,300,200,"#c300fff4"],
    [900,0,-600,0,90,0,200,200,"#c300fff4"],
    [200,0,-50,0,90,0,100,200,"#ca1010"],
    [50,0,-1200,0,0,0,2300,200,"#ca1010"],
    [0,40,-1098,60,0,0,250,235,"#ca1010"]
]

coinsArray[2] = [
    [-650,30,750,0,-30,0,50,50,"#FFFF00",50],
    [150,30,850,0,90,0,50,50,"#FFFF00",50],
    [-800,30,-650,0,-30,0,50,50,"#FFFF00",50],

]

keysArray[2] = [
    [850,30,50,0,0,0,50,50,"#FF0000"]
]

finishArray[2] = [
    [900,100,-300,90,0,0,198,197,"Patterns/sonic-portal.gif"]
]

startArray[2] = [
    [-900,0,-900,0,0]
]

var map = new Array();
var coins = new Array();
var keys = new Array();
var finish = new Array();
var start = new Array();

//variables for movement
var PressLeft = 0;
var PressRight = 0;
var PressForward = 0;
var PressBack = 0;
var PressUp = 0;
var PressDown = 0;
var MouseX = 0;
var MouseY = 0;
var lock = false;
var canlock = false;
var speed = 1;
var onGround = true; //if the player is on the ground
var g = 0.1; //acceleration of gravity
var dx = dy = dz = 0;

//link variable to container
var container = document.getElementById("container");
//if the mouse ir pressed
container.onclick = function(){
	if (canlock) container.requestPointerLock();
}

//if the key is pressed
document.addEventListener("keydown",(event) =>{
	if (event.key == "w"){
		PressForward = 1;
	}
	if (event.key == "s"){
		PressBack = 1;
	}
	if (event.key == "d"){
		PressRight = 1;
	}
	if (event.key == "a"){
		PressLeft = 1;
	}
	if (event.key == " "){
		PressUp = 1;
	}
	if (event.key == "Control"){
		PressDown = 1;
	}
	if (event.key == "q"){
		speed = 5;
		widget4.style.display = "block";
			
	}
})

//if the key is released
document.addEventListener("keyup", (event) =>{
	if (event.key == "w"){
		PressForward = 0;
	}
	if (event.key == "s"){
		PressBack = 0;
	}
	if (event.key == "d"){
		PressRight = 0;
	}
	if (event.key == "a"){
		PressLeft = 0;
	}
	if (event.key == " "){
		PressUp = 0;
	}
	if (event.key == "Control"){
		PressDown = 0;
	}
	if (event.key == "q"){
		speed = 1;
		widget4.style.display = "none";
	}
})

//locked mouse listener
document.addEventListener("pointerlockchange", (event) =>{
	lock = !lock;
})

//mouse movement listener
document.addEventListener("mousemove", (event) =>{
	MouseX = event.movementX;
	MouseY = event.movementY;
})

var pawn = new player(0,0,0,0,0);
var world = document.getElementById("world");

function update(){
	//count movement
	dx = (Math.cos(pawn.ry * deg) * (PressRight - PressLeft) - 
		Math.sin(pawn.ry * deg) * (PressForward - PressBack)) * speed;
	dz = (- Math.sin(pawn.ry * deg) * (PressRight - PressLeft) -
		Math.cos(pawn.ry * deg) * (PressForward - PressBack)) * speed;
	//dx = PressRight - PressLeft;
	//dz = - (PressForward - PressBack);
	//dy = PressDown - PressUp;
	dy = dy + g;
	if(onGround){
		dy = -PressUp * pawn.vy;
		onGround = false;

	}
	drx = MouseY/4;
	dry = - MouseX/4;
	MouseY = MouseX = 0;
	collision();
	
	
	//add movement to the coordinates
	pawn.x = pawn.x + dx;
	pawn.y = pawn.y + dy;
	pawn.z = pawn.z + dz;
	//if the mouse is locked
	if (lock){
		pawn.rx = pawn.rx + drx;
		pawn.ry = pawn.ry + dry;
	}
	
	//change coordinates of the world
	world.style.transform = "translateZ(600px)" +
							"rotateX(" + (-pawn.rx) + "deg)" +
							"rotateY(" + (-pawn.ry) + "deg)" +
							"translate3d(" + (-pawn.x) + "px," + (-pawn.y) + "px," + (-pawn.z) + "px)";
}

function CreateNewWorld(){
	CreateSquares(map,"map");
}

function clearWorld(){
	world.innerHTML = "";
}

function CreateSquares(squares,string){
	for (let i = 0; i < squares.length; i++){
		
		//create rectangles and styles 
		let newElement = document.createElement("div");
		newElement.className = string + " square";
		newElement.id = string + i;
		newElement.style.width = squares[i][6] + "px";
		newElement.style.height = squares[i][7] + "px";
		newElement.style.background = squares[i][8];
		newElement.style.backgroundImage =
					"url(" + squares[i][8] + ")";
		newElement.style.borderRadius = squares[i][9] +"%";
		newElement.style.boxShadow = "0 0 " + squares[i][10] + "px " + squares[i][8];
		newElement.style.transform = 
			"translate3d(" + 
			(600 - squares[i][6]/2 + squares[i][0]) + "px," + 
			(400 - squares[i][7]/2 + squares[i][1]) + "px," + 
			squares[i][2] + "px)" +
			"rotateX(" + squares[i][3] + "deg)" + 
			"rotateY(" + squares[i][4] + "deg)" + 
			"rotateZ(" + squares[i][5] + "deg)";
		//insert rectangles into the world
		world.append(newElement);
	}


}
function collision(){
	onGround = false;
	for (let i = 0; i < map.length; i++){
  
		//count player coordinates in the rectagle coordinate system
		let x0 = pawn.x - map[i][0];
		let y0 = pawn.y - map[i][1];
		let z0 = pawn.z - map[i][2];
		
		let x1 = x0 + dx;
		let y1 = y0 + dy;
		let z1 = z0 + dz;

		if((x1**2 + y1**2 + z1**2) < (map[i][6]**2 + map[i][7]**2)){
		
			let point0 = coorTransform(x0,y0,z0,map[i][3],map[i][4],map[i][5]);
			let point1 = coorTransform(x1,y1,z1,map[i][3],map[i][4],map[i][5]);
			let normal = coorReTransform(0,0,1,map[i][3],map[i][4],map[i][5]);


			//condition of collision
			if((Math.abs(point1[0]) < (map[i][6] + 90)/2) &&
			(Math.abs(point1[1]) < (map[i][7] + 90)/2) &&
			(Math.abs(point1[2]) < 50)){
				point1[2] = Math.sign(point0[2]) * 50;
				let point2 = coorReTransform(point1[0],point1[1],point1[2],map[i][3],map[i][4],map[i][5]);
				dx = point2[0] - x0;
				dy = point2[1] - y0;
				dz = point2[2] - z0;
				if(Math.abs(normal[1]) == 1){
					onGround = true;
				}
			}
		}	
 	}	
}

function coorTransform(x0,y0,z0,rxc,ryc,rzc){
	let x1 =  x0;
	let y1 =  y0*Math.cos(rxc*deg) + z0*Math.sin(rxc*deg);
	let z1 = -y0*Math.sin(rxc*deg) + z0*Math.cos(rxc*deg);
	let x2 =  x1*Math.cos(ryc*deg) - z1*Math.sin(ryc*deg);
	let y2 =  y1;
	let z2 =  x1*Math.sin(ryc*deg) + z1*Math.cos(ryc*deg);
	let x3 =  x2*Math.cos(rzc*deg) + y2*Math.sin(rzc*deg);
 	let y3 = -x2*Math.sin(rzc*deg) + y2*Math.cos(rzc*deg);
	let z3 =  z2;
	return [x3,y3,z3];
}


function coorReTransform (x3,y3,z3,rxc,ryc,rzc){
	let x2 =  x3*Math.cos(rzc*deg) - y3*Math.sin(rzc*deg);
	let y2 =  x3*Math.sin(rzc*deg) + y3*Math.cos(rzc*deg);
	let z2 =  z3
	let x1 =  x2*Math.cos(ryc*deg) + z2*Math.sin(ryc*deg);
	let y1 =  y2;
	let z1 = -x2*Math.sin(ryc*deg) + z2*Math.cos(ryc*deg);
	let x0 =  x1;
	let y0 =  y1*Math.cos(rxc*deg) - z1*Math.sin(rxc*deg);
	let z0 =  y1*Math.sin(rxc*deg) + z1*Math.cos(rxc*deg);
	return [x0,y0,z0];
}
