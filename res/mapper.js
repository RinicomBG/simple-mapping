'use strict';

function SimpleMap(element) {
	var containerRect = element.getBoundingClientRect();
	//console.log(containerRect.width, containerRect.height);
	this.tileContainerDiv = element.querySelector('#map-tile-container');
	this.containerDiv = element;
	this.dimensions = { width: 0, height: 0 };
	this.tileElements = [];
	this.locationLoaded = { tileTopX: 0, tileTopY: 0 };
	this.locationVisible = { x: 0, y: 0 };
	this.centreLocation = { x: 0, y: 0 };

	this.createTile = function(zoom_level, x, y, left, top) {
		var div = document.createElement('div');
		//div.class = 'map-tile';
		div.id = `tile-${x}-${y}`;
		div.classList.add('map-tile');
		div.style.left = `${left}px`;
		div.style.top = `${top}px`;
		div.style.backgroundImage = 'url(\'tile/' + zoom_level + '/' + x + '/' + y + '.png\')';
		div.style.backgroundSize = 'cover';
		return div;
	};

	this.addTiles = function(zoom_level, start_x, start_y, width, height) {
		const TILE_HEIGHT = 256;
		const TILE_WIDTH = 256;
		for (var x = 0; x < width; ++x) {
			this.tileElements[x] = [];
			for (var y = 0; y < height; ++y) {
				var tileDiv = this.createTile(zoom_level, start_x + x, start_y + y, x * TILE_WIDTH, y * TILE_HEIGHT);
				this.tileContainerDiv.appendChild(tileDiv);
				this.tileElements[x][y] = tileDiv;
			}
		}
		this.dimensions.width = width;
		this.dimensions.height = height;
		this.locationLoaded.tileTopX = start_x;
		this.locationLoaded.tileTopY = start_y;
		const tileContainer = this.tileContainerDiv;
		tileContainer.style.width = `${width*TILE_WIDTH}px`;
		tileContainer.style.height = `${height*TILE_HEIGHT}px`;
	};

	this.clearTiles = function() {
		this.tileContainerDiv.replaceChildren();
	};

	// this function takes the location that should me moved to the centre of
	// the screen in tile coordiates
	this.centre = function(x, y) {
		const TILE_WIDTH = 256;
		const TILE_HEIGHT = 256;

		const tileContainerX = (x - this.locationLoaded.tileTopX) * TILE_WIDTH;
		const tileContainerY = (y - this.locationLoaded.tileTopY) * TILE_HEIGHT;

		this.centreLocation.x = x;
		this.centreLocation.y = y;

		console.log("pixel location: x " + tileContainerX + " y " + tileContainerY);

		const containerRect = this.containerDiv.getBoundingClientRect();
		const containerWidth = containerRect.width;
		const containerHeight = containerRect.height;
		const containerCentreX = containerWidth / 2;
		const containerCentreY = containerHeight / 2;

		// top left location in tile coordinates
		this.locationVisible.x = x - (containerCentreX / TILE_WIDTH);
		this.locationVisible.y = y - (containerCentreY / TILE_HEIGHT);

		const offsetX = containerCentreX - tileContainerX;
		const offsetY = containerCentreY - tileContainerY;

		// Move the tile container
		const tileContainer = this.tileContainerDiv;
		tileContainer.style.left = `${offsetX}px`;
		tileContainer.style.top = `${offsetY}px`;
	};

	this.getOverlayLocation = function(x, y) {
		const TILE_WIDTH = 256;
		const TILE_HEIGHT = 256;
		const tileContainerX = (x - this.locationVisible.x) * TILE_WIDTH;
		const tileContainerY = (y - this.locationVisible.y) * TILE_HEIGHT;

		const offsetX = tileContainerX;
		const offsetY = tileContainerY;

		//const containerRect = this.containerDiv.getBoundingClientRect();
		//const containerWidth = containerRect.width;
		//const containerHeight = containerRect.height;
		return { x: offsetX, y: offsetY };
	};
}

function SimpleOverlay(element) {
	this.overlayCanvas = element;
	this.ctx = this.overlayCanvas.getContext("2d");
	this.setSize = function(width, height) {
		this.overlayCanvas.width = width;
		this.overlayCanvas.height = height;
	}
	this.drawPin = function(lat, lon) {
		const ctx = this.ctx;
		ctx.strokeStyle = "red";
		ctx.lineWidth = 5;
		ctx.strokeRect(50, 50, 100, 100);
	}
}

function DotAnimator(canvas) {
	this.canvas = canvas;
	this.ctx = canvas.getContext("2d");
	this.colors = ["red", "green", "blue"];
	this.colorIndex = 0;
	this.visible = true;
	this.lastToggleTime = performance.now();
	this.x = 50;
	this.y = 50;

	this.draw = function() {
		this.ctx.clearRect(0, 0, canvas.width, canvas.height);
		if (this.visible) {
			this.ctx.beginPath();
			this.ctx.arc(this.x, this.y, 5, 0, Math.PI * 2);
			this.ctx.fillStyle = this.colors[this.colorIndex];
			this.ctx.fill();
		}
	};

	this.update = () => {
		let now = performance.now();
		if (now - this.lastToggleTime >= 500) {
			this.visible = !this.visible;
			if (this.visible) {
				this.colorIndex = (this.colorIndex + 1) % this.colors.length;
			}
			this.lastToggleTime = now;
		}
		this.draw();
		requestAnimationFrame(this.update);
	};

	this.start = function() {
		requestAnimationFrame(this.update);
	};

	this.onResize = function(parentElement) {
		const containerRect = parentElement.getBoundingClientRect();
		this.canvas.width = containerRect.width;
		this.canvas.height = containerRect.height;
		this.x = containerRect.width / 2;
		this.y = containerRect.height / 2;
		console.log('width: ', this.canvas.width, ' height: ', this.canvas.width);
	};
}

//const animator = new DotAnimator(document.getElementById("myCanvas"));
//animator.start();

function latLonToTile(lat, lon, zoom) {
    // Convert Latitude and Longitude to Web Mercator tile locations
	var n = Math.pow(2, zoom);

	var sec = function(number) {
		return 1.0 / Math.cos(number);
	}
	var xtile = n * ((lon + 180) / 360);
	var lat_rad = lat * Math.PI / 180;
	var ytile = n * (1 - (Math.log(Math.tan(lat_rad) + sec(lat_rad)) / Math.PI)) / 2.0;
	return { x: xtile, y: ytile };
}

function moveDot(simpleMap, dotAnimator) {
}

// Riverway House
var lat = 54.0553139;
var lon = -2.8042204;
var zoom = 16;

// console.log(latLonToTile(lat, lon, zoom));

// https://tile.openstreetmap.org/16/32257/21025.png
// https://tile.openstreetmap.org/16/32263/21023.png

