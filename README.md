# ElectionSeva

A hackathon prototype for planning polling booths and helping voters reach them. It was built for round 2 of a HERE hackathon, on HERE's mapping APIs.

## What it does

**For the Election Commission**

- Browse candidate booth locations on a map and add or update booths.
- See a suitability score for each location. Nearby hospitals, police stations and fire stations raise it; industrial zones and cargo centres lower it.
- Get suggested numbers of staff, police and booths based on population density.

**For voters**

- See the assigned booth on a map with a driving route to it.
- See the queue length and an estimated waiting time.
- Show a QR code for the visit (a placeholder for now).

## What is simulated

This is a prototype, not something to run an election on:

- Population density and queue length are random numbers standing in for real data feeds.
- The commission login is a placeholder, and voter passwords are stored as plain text. Do not deploy it or enter real details.

## Built with

Next.js 14, React 18, Tailwind CSS, Leaflet, Express, MySQL, and the HERE discover, geocoding and routing APIs.

## Run it locally

You need Node.js and MySQL.

1. Clone and install:

   ```bash
   git clone https://github.com/Ka1Thakkar/ElectionSeva.git
   cd ElectionSeva
   npm install
   ```

2. Create a database called `here_hackathon`. The original schema is not in the repo; this one is worked out from the queries in `server/index.js`:

   ```sql
   CREATE TABLE Polls (
     boothId INT AUTO_INCREMENT PRIMARY KEY,
     lat DOUBLE NOT NULL,
     lng DOUBLE NOT NULL,
     name VARCHAR(255),
     category VARCHAR(64),
     total INT,
     staff INT,
     police INT,
     UNIQUE (lat, lng)
   );

   CREATE TABLE Users (
     email VARCHAR(255) PRIMARY KEY,
     username VARCHAR(255),
     password VARCHAR(255),
     voterId VARCHAR(64),
     address TEXT,
     boothId INT
   );
   ```

3. Put your MySQL user and password in `server/index.js`, then start the API on port 3001:

   ```bash
   node server/index.js
   ```

4. Create `.env.local` with your [HERE](https://www.here.com/developer) keys. The browser uses them directly, so restrict them to your own domain:

   ```bash
   LOCATION_API=   # HERE key for search and places
   MAP_API=        # HERE key for map tiles
   ```

5. In a second terminal, start the app:

   ```bash
   npm run dev
   ```

The voter side is at [localhost:3000](http://localhost:3000) and the commission side at [localhost:3000/election-login](http://localhost:3000/election-login).

## Contributors

[Roshan-4956](https://github.com/Roshan-4956) and [Ka1Thakkar](https://github.com/Ka1Thakkar).

## Contact

For any questions or feedback, please reach out to [kavan1357@gmail.com](mailto:kavan1357@gmail.com).
