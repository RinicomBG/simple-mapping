-- Function to convert latitude and longitude to Web Mercator tile coordinates
local function latLonToTile(lat, lon, zoom)
    local n = math.pow(2, zoom)
    local function sec(number)
        return 1.0 / math.cos(number)
    end
    local xtile = n * ((lon + 180) / 360)
    local lat_rad = lat * math.pi / 180
    local ytile = n * (1 - (math.log(math.tan(lat_rad) + sec(lat_rad)) / math.pi)) / 2.0
    return xtile, ytile
end

local function generateTileUrls(centerLat, centerLon, zoom, width, height)
    local centretilex, centretiley = latLonToTile(centerLat, centerLon, zoom)
	centretilex = math.floor(centretilex)
	centretiley = math.floor(centretiley)
    local urls = {}

    for y = centretiley - math.floor(height / 2), centretiley + math.floor(height / 2) do
        for x = centretilex - math.floor(width / 2), centretilex + math.floor(width / 2) do
            -- Construct the URL for this tile (assuming OpenStreetMap tile server)
			-- a local docker instance MUST be used.
			-- server tile.openstreetmap.org (public tile server)
            local url = string.format("http://127.0.0.1:8080/tile/%d/%d/%d.png", zoom, x, y)
            table.insert(urls, url)
        end
    end

    return urls
end

centreLat = 37.5665
centreLon = 126.9780

-- Example usage:
local lat = centreLat
local lon = centreLon
local zoom = 14        -- Zoom level

-- Get tile coordinates
local tilex, tiley = latLonToTile(lat, lon, zoom)

-- Print the result - these are the central tile coordinates
--print("x,y: " .. tilex .. ", " .. tiley)

local width = 40             -- Number of tiles horizontally
local height = 32            -- Number of tiles vertically

-- This is the Top Left location of the loaded tiles
--print("x: " .. (tilex - (width / 2)) .. " y: " .. (tiley - (height / 2)))

-- Generate the tile URLs
local tileUrls = generateTileUrls(centreLat, centreLon, zoom, width, height)

-- Print the URLs
for _, url in ipairs(tileUrls) do
    print(url)
end

