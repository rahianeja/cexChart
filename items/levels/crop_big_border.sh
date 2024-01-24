#!/bin/bash

# Specify the source directory and output directory relative to the script location
src_dir="material"
output_dir="$src_dir/output"

# Create the output directory if it doesn't exist
mkdir -p "$output_dir"

# Loop through each image in the source directory
for image in "$src_dir"/*; do
    # Get the filename without the path
    filename=$(basename "$image")

    # Use identify to get the original image dimensions (requires ImageMagick)
    dimensions=$(identify -format "%w %h" "$image")
    read -r width height <<< "$dimensions"
    
    # Determine the maximum dimension
    max_dim=$((width > height ? width : height))

    # Use convert to resize the image, keeping the aspect ratio, and adding black background to the shorter side (requires ImageMagick)
    convert "$image" -resize "${max_dim}x${max_dim}" -gravity center -background black -extent "${max_dim}x${max_dim}" "$output_dir/$filename"
    
    echo "Resized and padded: $filename"
done

echo "All images resized and padded."
