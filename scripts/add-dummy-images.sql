-- Update books with permanent dummy image URLs
UPDATE books 
SET cover_image_url = CASE 
  WHEN id = 1 THEN '/placeholder.svg?height=300&width=200'
  WHEN id = 2 THEN '/placeholder.svg?height=300&width=200'
  WHEN id = 3 THEN '/placeholder.svg?height=300&width=200'
  WHEN id = 4 THEN '/placeholder.svg?height=300&width=200'
  WHEN id = 5 THEN '/placeholder.svg?height=300&width=200'
  ELSE cover_image_url
END
WHERE id IN (1, 2, 3, 4, 5);
