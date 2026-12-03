Integrante: Eliseo Elisa Pistoia
Tema: Recetas de The Meal DB 
API elegidos: The Meal DB 

Instrucciones para instalar y correr el proyecto:
	## Instrucciones para instalar y correr el proyecto

	### Requisitos previos
	- Node.js (versión 18 o superior), npm, git y firebase instalados.

	### 1. Clonar el repositorio
		git clone [https://github.com/EliP22/tp2appsmobile.git](https://github.com/EliP22/tp2appsmobile.git)
		cd tp2appsmobile

	### 2 - instalar dependencias
		npm install

	### 3 - Configurar varables de entorno
		VITE_FIREBASE_API_KEY=AIzaSyA6JrmT7SogEZfHrWzgKZE9A9gDy2zWc8E
		VITE_FIREBASE_AUTH_DOMAIN=tp2appsmobile.firebaseapp.com
		VITE_FIREBASE_PROJECT_ID=tp2appsmobile
		VITE_FIREBASE_STORAGE_BUCKET=tp2appsmobile.firebasestorage.app
		VITE_FIREBASE_MESSAGING_SENDER_ID=884246252574
		VITE_FIREBASE_APP_ID=1:884246252574:web:ba11dea27a55d97649320f

	### 4 - ejecutar en modo desarrollo
		npm run dev
	
	### 5. Generar build de producción y desplegar en Firebase Hosting
		npm run build
		firebase deploy --only hosting



Cómo configurar las variables de entorno:
	VITE_FIREBASE_API_KEY=AIzaSyA6JrmT7SogEZfHrWzgKZE9A9gDy2zWc8E
	VITE_FIREBASE_AUTH_DOMAIN=tp2appsmobile.firebaseapp.com
	VITE_FIREBASE_PROJECT_ID=tp2appsmobile
	VITE_FIREBASE_STORAGE_BUCKET=tp2appsmobile.firebasestorage.app
	VITE_FIREBASE_MESSAGING_SENDER_ID=884246252574
	VITE_FIREBASE_APP_ID=1:884246252574:web:ba11dea27a55d97649320f


URL pública de Firebase: https://tp2appsmobile.web.app/
La opción de IA elegida: gemini 3.5-flash-lite
capturas de la versión móvil: img/ssMobile.png
 y de escritorio: img/ssDesktop.png
