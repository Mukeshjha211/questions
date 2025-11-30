/*

✅ 1. What are the steps for deploying code to AWS?


Improved Answer:
The steps for deploying code to AWS are:
1. Create an EC2 instance
2. Install Node.js and npm
3. Clone the repository
4. Install dependencies
5. Start the server


Common deployment flow (for Node.js apps using EC2):
Push code to GitHub (or any VCS)

Launch an EC2 instance (Amazon Linux or Ubuntu)

SSH into EC2

Install dependencies:

bash
Copy
Edit
sudo yum install git
sudo yum install nodejs npm
Clone your project:

bash
Copy
Edit
git clone <your-repo-url>
cd your-project
Install Node.js dependencies:

bash
Copy
Edit
npm install
Setup environment variables (.env file or system variables)

Run your app with PM2 (recommended)

bash
Copy
Edit
pm2 start index.js
Open security group ports (e.g., 80, 3000)

Optional: Use Nginx as reverse proxy or setup domain with Route53.



✅ 2. What files should be in .gitignore?


Improved Answer:
The .gitignore file should contain files that should not be tracked by Git.
Example:
node_modules/
.env
.DS_Store
.env.local
.env.development.local
.env.test.local
.env.production.local



.gitignore prevents certain files from being committed to the repository.

Common entries:

pgsql
Copy
Edit
node_modules/
.env
.DS_Store
*.log
package-lock.json (optional for libraries)
coverage/
build/
node_modules/: heavy and rebuilt using npm install

.env: contains secrets

*.log: unnecessary and large over time


✅ 3. What is the use of pm2 ? What advantage does it give?


Improved Answer:
PM2 is a process manager for Node.js applications. It helps keep applications running and restarts them if they crash.

🔹 PM2
Keeps apps running
Restarts apps if they crash
Handles scaling and load balancing
Example:
pm2 start index.js --name "my-app"
pm2 save
pm2 startup


PM2 is a process manager for Node.js applications.

Benefits:
Keeps your app alive forever (auto-restart on crash)

Logs management (stdout, errors)

Can run apps in the background

Easy to scale (cluster mode)

Without PM2, your app stops if the terminal closes or it crashes.



✅ 4. What are the different pm2 commands that you have used?


Improved Answer:
PM2 has several commands to manage processes:

pm2 start: Start an app
pm2 stop: Stop an app
pm2 restart: Restart an app
pm2 delete: Delete an app


Most common PM2 commands:

bash
Copy
Edit
pm2 start index.js           # start app
pm2 list                     # list all processes
pm2 stop <id|name>           # stop a process
pm2 restart <id|name>        # restart
pm2 delete <id|name>         # delete from process list
pm2 logs                     # view logs
pm2 monit                    # monitor usage
pm2 save                     # save processes (for reboot)
pm2 startup                  # setup auto-restart on reboot



✅ 5. What is the use package json file?


Improved Answer:
The package.json file is used to manage dependencies and scripts for a Node.js project.

🔹 package.json
Lists dependencies
Defines scripts (start, build, test)
Example:
"scripts": {
  "start": "node index.js",
  "build": "npm install && npm run test"
}


The package.json file is the manifest of a Node.js project.

It contains:
Project metadata (name, version)

Scripts (like npm start, npm test)

List of dependencies

Entry point of the app (main field)

Helps others reproduce your project setup



✅ 6. What is the use of packagelock.json?Why do we even need it?


Improved Answer:
The package-lock.json file is used to manage dependencies and their versions for a Node.js project.

🔹 package-lock.json
Lists dependencies
Defines versions
Example:
"dependencies": {
  "express": "^4.18.2"
}

package-lock.json ensures:
Consistent dependency versions
Reproducible builds
Prevents version conflicts
Helps npm install faster
Helps npm audit
Helps npm update
Helps npm uninstall
Helps npm install
Helps npm install


package-lock.json locks the exact version of every dependency (and sub-dependency).

Purpose:
Ensures consistent installs across environments

Prevents bugs due to different package versions

Even if package.json says "express": "^4.18.0", package-lock.json locks it to something like 4.18.2.

This is critical in production.


✅ 7.What is the difference between dependencies and devdependencies in package.json? When to use what?


Improved Answer:
Dependencies are packages that are required for the application to run.
DevDependencies are packages that are only needed for development.

Rule of thumb:
dependencies: Needed to run the app

devDependencies: Only needed during development or testing

When installing a dev tool:

bash
Copy
Edit
npm install nodemon --save-dev




*/
