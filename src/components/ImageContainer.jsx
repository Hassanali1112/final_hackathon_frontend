import { memo } from "react";

const ImageContainer = memo((props) => {
  return (
    <div className="relative h-full min-h-[400px] lg:min-h-screen">
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/30 via-transparent to-indigo-600/30 z-10"></div>

      {/* Main Image */}
      <img
        src={props.imageUrl}
        alt={props.alt}
        className="w-full h-full object-cover object-center"
        loading="lazy"
      />

      {/* Content Overlay */}
      <div className="absolute inset-0 flex items-center justify-center z-20 p-8">
        <div className="text-center text-white max-w-md">
          <h2 className="text-2xl lg:text-3xl font-bold mb-4 drop-shadow-lg">
            Join Our Community
          </h2>
          <p className="text-lg opacity-90 drop-shadow-md">
            Start your academic journey with thousands of students worldwide.
          </p>
        </div>
      </div>
    </div>
  );
});

ImageContainer.displayName = "ImageContainer";

export default ImageContainer;
