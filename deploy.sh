#!/bin/bash

# Número de despliegues que quieres realizar
num_deploys=60

# Loop para crear y desplegar varios proyectos con nombres aleatorios
for ((i=1; i<=num_deploys; i++))
do
  # Generar un nombre aleatorio para el proyecto
  project_name="project-$(openssl rand -hex 3)"  # Nombre aleatorio con 6 caracteres hexadecimales

  echo "Desplegando $project_name..."
  
  # Desplegar el proyecto en Vercel con el nombre aleatorio y capturar solo la URL
  vercel --name "$project_name" --prod --yes | grep -E '^https://' >> output.log

  # Extraer la URL más reciente del archivo de log
  deployed_url=$(tail -n 1 output.log)
  
  # Extraer el nombre del proyecto desde la URL
  deployed_name=$(echo "$deployed_url" | awk -F'/' '{print $3}')

  # Guardar el nombre del proyecto en el archivo
  echo "$deployed_name" >> "$output_file"

  echo "Desplegado: $deployed_url"
  
  # Esperar un poco antes de hacer el siguiente deploy
  #sleep 5
done

echo "Todos los despliegues han sido completados."
echo "Los nombres de los proyectos se han guardado en $output_file."
