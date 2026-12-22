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

const Student = ({ student }) => (
  <article className="max-w-md mx-auto p-6 bg-white rounded-lg shadow space-y-4">
    <div className="flex flex-col items-center space-y-3">
      <Avatar
        src={student.picture}
        name={`${student.firstName} ${student.lastName}`}
      />
      <h2 className="text-2xl font-bold">{`${student.firstName} ${student.lastName}`}</h2>
      <p className="text-sm text-gray-500">{student.city}</p>
    </div>

    <p className="text-gray-800">{student.bio}</p>

    <div className="flex flex-wrap gap-2">
      {student.tags?.map((tag) => (
        <Tag key={tag} label={tag} />
      ))}
    </div>

    <Grade gpa={student.gpa} />

    <Stats
      followers={student.followers}
      following={student.following}
    />

    <button className="w-full py-2 bg-yellow-600 hover:bg-yellow-700 text-brown-900 font-semibold rounded">
      Follow
    </button>
  </article>
);

export default Student;
