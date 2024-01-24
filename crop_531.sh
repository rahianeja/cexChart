#!/bin/bash

# Specify the source directory and output directory
src_dir="material"
output_dir="/Users/rohit/Developer/ionicProj/cropped"

# Create the output directory if it doesn't exist
mkdir -p "$output_dir"

# Loop through each image in the source directory
for image in "$src_dir"/*; do
    # Get the filename without the path
    filename=$(basename "$image")
    
    # Use sips to get the original image dimensions
    width=$(sips -g pixelWidth "$image" | awk '/pixelWidth:/{print $2}')
    height=$(sips -g pixelHeight "$image" | awk '/pixelHeight:/{print $2}')
    
    # Determine the minimum dimension
    min_dim=$((width < height ? width : height))

    # Use sips to crop and resize the image to make it square
    sips --cropToHeightWidth "$min_dim" "$min_dim" "$image" --out "$output_dir/$filename"
    
    echo "Cropped and resized: $filename"
done

echo "All images cropped and resized."