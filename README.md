INSTALLATION INSTRUCTIONS:

Open Visual Studio - Open a Folder where you will place the clone repository (C , Documents, Download , Desktop, a new folder)

Open a New Terminal and write the following codes one by one:
        node -v
        npm -v
        git
If you don't have them, must install them

Clone the repository - Write the command:

        git clone https://github.com/e2205680/plant-library.git

The clone folder "plant-library" will appear . Move to that folder:

        cd plant-library

Open a New Terminal (you are now inside plant-library folder) 

Install all required Node.js packages - Write the command:

        npm install

Start the server - Write the command:

        node server.js

Open the application - Open your browser and navigate to the html page: 

        http://localhost:3000/

You will see a cards of plants with colored border for each plant
Click a card to open a detailed plant page.

API Endpoints:

Retrieve all plants: http://localhost:3000/plants

Retrieve a single plant by ID: http://localhost:3000/api/plants/1

Stop the server with : ctrl + c