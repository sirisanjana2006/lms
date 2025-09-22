import React, { useState, useEffect, useContext } from "react";
import { useParams } from "react-router-dom";
import { AppContext } from "../../context/AppContext";
import Loading from "../../components/student/Loading";
import { assets } from "../../assets/assets";
import humanizeDuration from "humanize-duration"; // For formatting lecture duration
import Footer from "../../components/educator/Footer";

const CourseDetails = () => {
  const { id } = useParams();
  const [courseData, setCourseData] = useState(null);
  const [openSections, setOpenSections] = useState({});
  const {
    allCourses,
    calculateRating,
    calculateNoOfLectures,
    calculateCourseDuration,
    calculateChapterTime,
    user, // from context (for enrolled check)
  } = useContext(AppContext);

  // Fetch course by ID
  const fetchCourseData = () => {
    if (!allCourses || allCourses.length === 0) return;

    const findCourse = allCourses.find(
      (course) =>
        course.id?.toString() === id || course._id?.toString() === id
    );

    setCourseData(findCourse || null);
  };

  useEffect(() => {
    fetchCourseData();
  }, [allCourses, id]);

  const toggleSection = (index) => {
    setOpenSections((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  if (!courseData) return <Loading />;

  const isEnrolled = courseData.enrolledStudents?.includes(user?._id);

  return (
    <div className="flex md:flex-row flex-col-reverse gap-10 relative items-start justify-between md:px-36 px-8 md:pt-30 pt-20 text-left min-h-screen">
      {/* background gradient */}
      <div className="absolute top-0 left-0 w-full h-section-height -z-10 bg-gradient-to-b from-cyan-100/70"></div>

      {/* course info */}
      <div className="max-w-2xl z-10 text-gray-500 flex-1">
        <h1 className="md:text-course-details-heading-large text-course-details-heading-small font-semibold text-gray-800">
          {courseData.courseTitle}
        </h1>

        <p
          className="pt-4 md:text-base text-sm"
          dangerouslySetInnerHTML={{
            __html: courseData.courseDescription?.slice(0, 200) || "",
          }}
        ></p>

        {/* review and ratings */}
        <div className="flex items-center space-x-2 pt-3 pb-1 text-sm">
          <p>{calculateRating(courseData)}</p>
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <img
                key={i}
                src={
                  i < Math.floor(calculateRating(courseData))
                    ? assets.star
                    : assets.star_blank
                }
                alt="rating star"
                className="w-3.5 h-3.5"
              />
            ))}
          </div>
          <p className="text-gray-600">
            {courseData.courseRatings?.length || 0}{" "}
            {(courseData.courseRatings?.length || 0) > 1 ? "ratings" : "rating"}
          </p>
          <p>
            {courseData.enrolledStudents?.length || 0}{" "}
            {(courseData.enrolledStudents?.length || 0) > 1
              ? "students"
              : "student"}
          </p>
        </div>

        <p className="text-sm">
          Course by <span className="text-blue-600 underline">GreatStack</span>
        </p>

        {/* course structure */}
        <div className="pt-8 text-gray-800">
          <h2 className="text-xl font-semibold">Course Structure</h2>
          <div className="pt-5">
            {courseData.courseContent.map((chapter, index) => (
              <div
                key={index}
                className="border border-gray-300 bg-white mb-2 rounded"
              >
                <div
                  className="flex items-center justify-between px-4 py-3 cursor-pointer select-none"
                  onClick={() => toggleSection(index)}
                >
                  <div className="flex items-center gap-2">
                    <img
                      className={`transform transition-transform ${
                        openSections[index] ? "rotate-180" : ""
                      }`}
                      src={assets.down_arrow_icon}
                      alt="arrow-icon"
                    />
                    <p className="font-medium md:text-base text-sm">
                      {chapter.chapterTitle}
                    </p>
                  </div>
                  <p className="text-sm md:text-default">
                    {chapter.chapterContent.length} lectures -{" "}
                    {calculateChapterTime(chapter)}
                  </p>
                </div>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openSections[index] ? "max-h-96" : "max-h-0"
                  }`}
                >
                  <ul className="list-disc md:pl-10 pl-4 pr-4 py-2 text-gray-600 border-t border-gray-300">
                    {chapter.chapterContent.map((lecture, i) => (
                      <li key={i} className="flex items-start gap-2 py-1">
                        <img
                          src={assets.play_icon}
                          alt="play icon"
                          className="w-4 h-4 mt-1"
                        />
                        <div className="flex items-center justify-between w-full text-gray-800 text-xs md:text-default">
                          <p>{lecture.lectureTitle}</p>
                          <div className="flex gap-2">
                            {lecture.isPreviewFree && (
                              <p className="text-blue-500 cursor-pointer">
                                Preview
                              </p>
                            )}
                            <p>
                              {humanizeDuration(
                                lecture.lectureDuration * 60 * 1000,
                                { units: ["h", "m"], round: true }
                              )}
                            </p>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Full course description */}
          <div className="py-20 text-sm md:text-default">
            <h3 className="text-xl font-semibold text-gray-800">
              Course Description
            </h3>
            <p
              className="pt-3 rich-text"
              dangerouslySetInnerHTML={{ __html: courseData.courseDescription }}
            ></p>
          </div>
        </div>
      </div>

      {/* right side enroll box */}
      <div className="w-full md:w-80 shadow-lg rounded-lg p-5 bg-white sticky top-28 z-20">
        <img
          src={courseData.courseThumbnail}
          alt="Course thumbnail"
          className="rounded-md mb-4"
        />

        <div className="flex items-center gap-2 text-red-500 mb-3">
          <img
            className="w-4 h-4"
            src={assets.time_left_clock_icon}
            alt="time left clock icon"
          />
          <p>
            <span className="font-medium">5 days</span> left at this price!
          </p>
        </div>

        <p className="text-2xl font-bold text-gray-800">₹39.99</p>
        <p className="text-sm text-gray-500 mb-4">20% off</p>

        {!isEnrolled ? (
          <button className="w-full bg-blue-600 text-white py-2 rounded-md font-medium hover:bg-blue-700">
            Enroll Now
          </button>
        ) : (
          <button className="w-full bg-green-600 text-white py-2 rounded-md font-medium cursor-default">
            Enrolled
          </button>
        )}
      </div>
    </div>

  );
};

export default CourseDetails;
