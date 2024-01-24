#!/bin/bash

input_image="input.jpeg"  # Replace with your input image file
output_image="output.png"  # Replace with your desired output image file

# Get the dimensions of the input image
dimensions=($(identify -format "%w %h" "$input_image"))

# Calculate the maximum dimension (width or height)
max_dimension=$(echo "${dimensions[0]} ${dimensions[1]}" | awk '{if ($1 > $2) print $1; else print $2}')

# Calculate the padding needed for the black background
padding=$(( (max_dimension - dimensions[0] + dimensions[1]) / 2 ))

# Resize and add black background
convert "$input_image" -gravity center -background black -extent "${max_dimension}x${max_dimension}" -resize 1024x1024^ -gravity center -extent 1024x1024 "$output_image"

echo "Image resized and saved to $output_image"
