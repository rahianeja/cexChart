#!/bin/bash

# Specify the source directory and output base directory
src_dir="cropped"
output_base_dir="partitioned"

# Create the output base directory if it doesn't exist
mkdir -p "$output_base_dir"

# Counter variable for folder names
counter=1

# Loop through each image in the source directory
for image in "$src_dir"/*; do
    # Check if the item is a file (not a directory)
    if [[ -f "$image" ]]; then
        # Increment counter for folder names
        imageset_dir="$output_base_dir/lvl$counter"
        ((counter++))

        # Create imageset directory if it doesn't exist
        mkdir -p "$imageset_dir"

        # Copy the source file to the level folder and name it "main.jpg"
        cp "$image" "$imageset_dir/main.jpg"

        # Use ImageMagick's magick command to divide image into 16 parts
        magick "$image" -crop 4x4@ +repage "$imageset_dir/part_%d.jpg"

        echo "Processed: $image"
    else
        echo "Skipped directory: $image"
    fi
done

echo "All images processed."
