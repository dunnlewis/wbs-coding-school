/* -----------------------------------------
 * Presentational pieces
 * ---------------------------------------*/
import { Grade } from "./Grade.jsx";

const Avatar = ({ src, name }) => (
  <img src={src} alt={name} className="w-24 h-24 rounded-full" />
);
const Tag = ({ label }) => (
  <span className="px-2 py-1 bg-yellow-200 text-yellow-800 text-xs font-semibold rounded-full">
    {label}
  </span>
);
const Stats = ({ followers, following }) => (
  <div className="flex space-x-4">
    <div>
      <p className="text-lg font-bold">{followers}</p>
      <p className="text-sm text-gray-500">Followers</p>
    </div>
    <div>
      <p className="text-lg font-bold">{following}</p>
      <p className="text-sm text-gray-500">Following</p>
    </div>
  </div>
);

const Student = ({ studentData }) => (
  <article className="max-w-md mx-auto p-6 bg-white rounded-lg shadow space-y-4">
    <div className="flex flex-col items-center space-y-3">
      <Avatar
        src={studentData.picture}
        name={`${studentData.firstName} ${studentData.lastName}`}
      />
      <h2 className="text-2xl font-bold">{`${studentData.firstName} ${studentData.lastName}`}</h2>
      <p className="text-sm text-gray-500">{studentData.city}</p>
    </div>

    <p className="text-gray-800">{studentData.bio}</p>

    <div className="flex flex-wrap gap-2">
      {studentData.tags.map((tag) => (
        <Tag key={tag} label={tag} />
      ))}
    </div>

    <Grade gpa={studentData.gpa} />

    <Stats
      followers={studentData.followers}
      following={studentData.following}
    />

    <button className="w-full py-2 bg-yellow-600 hover:bg-yellow-700 text-brown-900 font-semibold rounded">
      Follow
    </button>
  </article>
);

export default Student;
