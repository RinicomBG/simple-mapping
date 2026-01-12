# Minimal Mapping

For this exercise we will use a so-called "slippy map", I think that is a
stupid term and so I will try not use it again in this document.

## Translating Latitude and Longitude to WGS84

https://stackoverflow.com/questions/5320966/how-to-retrieve-individual-tile-images-using-google-maps-api
shows how to access tiles https://mts1.google.com/vt/x=2227&y=3120&z=13

https://wiki.openstreetmap.org/wiki/Slippy_map_tilenames
https://developers.google.com/maps/documentation/javascript/coordinates
World Geodetic System WGS84

## Tiles

The tiles are all rendered and downloaded as PNG images, a simple script
in Lua is available here to get a list of URLs that relate to the tile
locations for an area around a latitude and longitude.

## Quick Docker Usage

```
docker volume create osm-data

docker run \
    --rm \
    -v $(pwd)/south-korea.osm.pbf:/data/region.osm.pbf \
    -v osm-data:/data/database/ \
    overv/openstreetmap-tile-server \
    import

docker run \
    --rm \
    -p 8080:80 \
    -v osm-data:/data/database/ \
    overv/openstreetmap-tile-server \
    run
```

### Creating a Docker Container

The github repository contains the relevant information, follow this to
create and run the tile server with a PostgreSQL database server.

[https://github.com/Overv/openstreetmap-tile-server](https://github.com/Overv/openstreetmap-tile-server)

There is no need to download the whole world or all of Europe, it is very
big so best avoided:

[https://download.geofabrik.de/europe.html](https://download.geofabrik.de/europe.html)


