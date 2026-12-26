/** Gets a URL of the news post image, or a placeholder image if there isn't an image. */
export const getNewsPostImageUrl = (newsPostImage: string) => {
  // Show a placeholder image if there isn't an image in the database
  if (!newsPostImage) {
    return '/img/NewsImagePlaceholder.png'
  }

  return `data:image/png;base64,${newsPostImage}`
}
