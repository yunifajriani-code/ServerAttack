# Gunakan image Node.js resmi
FROM node:18

# Buat folder kerja di container
WORKDIR /app

# Salin file package.json dan install dependencies
COPY package*.json ./
RUN npm install

# Salin semua file project ke container
COPY . .

# Expose port server
EXPOSE 3000

# Jalankan server
CMD ["node", "Serverattacknini.js"]