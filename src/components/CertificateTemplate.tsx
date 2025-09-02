import { GraduationCap, Shield } from "lucide-react";

interface CertificateTemplateProps {
  studentName: string;
  studentId: string;
  department: string;
  certificateType: string;
  currentYear: string;
  purpose: string;
  dateIssued: string;
}

const CertificateTemplate = ({
  studentName,
  studentId,
  department,
  certificateType,
  currentYear,
  purpose,
  dateIssued,
}: CertificateTemplateProps) => {
  const getCertificateTitle = (type: string) => {
    switch (type) {
      case "bonafide-student":
        return "BONAFIDE STUDENT CERTIFICATE";
      case "bonafide-conduct":
        return "BONAFIDE & CONDUCT CERTIFICATE";
      case "bonafide-income":
        return "BONAFIDE CERTIFICATE FOR INCOME";
      case "bonafide-medical":
        return "BONAFIDE CERTIFICATE FOR MEDICAL TREATMENT";
      default:
        return "BONAFIDE CERTIFICATE";
    }
  };

  const getDepartmentFullName = (dept: string) => {
    const departments: { [key: string]: string } = {
      cse: "Computer Science and Engineering",
      ece: "Electronics and Communication Engineering", 
      eee: "Electrical and Electronics Engineering",
      mech: "Mechanical Engineering",
      civil: "Civil Engineering",
      it: "Information Technology"
    };
    return departments[dept] || dept;
  };

  const getYearText = (year: string) => {
    const yearMap: { [key: string]: string } = {
      "1": "First",
      "2": "Second", 
      "3": "Third",
      "4": "Fourth"
    };
    return yearMap[year] || year;
  };

  return (
    <div 
      id="certificate-template"
      className="bg-white p-12 max-w-4xl mx-auto"
      style={{ 
        width: '800px',
        minHeight: '600px',
        fontFamily: 'Times New Roman, serif',
        color: '#000000',
        lineHeight: '1.6'
      }}
    >
      {/* Header */}
      <div className="text-center mb-8 border-b-4 border-blue-800 pb-6">
        <div className="flex items-center justify-center mb-4">
          <GraduationCap size={60} className="text-blue-800 mr-4" />
          <div>
            <h1 className="text-3xl font-bold text-blue-800 mb-2">
              ADHIYAMAAN COLLEGE OF ENGINEERING
            </h1>
            <p className="text-lg text-gray-700">(An Autonomous Institution)</p>
            <p className="text-base text-gray-600">
              Hosur - 635109, Krishnagiri District, Tamil Nadu
            </p>
          </div>
          <Shield size={60} className="text-blue-800 ml-4" />
        </div>
        <div className="mt-4">
          <p className="text-lg font-semibold text-blue-700">
            DEPARTMENT OF {getDepartmentFullName(department).toUpperCase()}
          </p>
        </div>
      </div>

      {/* Certificate Title */}
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-blue-800 underline decoration-2">
          {getCertificateTitle(certificateType)}
        </h2>
      </div>

      {/* Certificate Content */}
      <div className="mb-8 text-justify" style={{ fontSize: '16px' }}>
        <p className="mb-4">
          This is to certify that <strong className="text-blue-800">{studentName.toUpperCase()}</strong>, 
          bearing Register Number <strong className="text-blue-800">{studentId.toUpperCase()}</strong>, 
          is a bonafide student of this institution.
        </p>

        <p className="mb-4">
          He/She is currently pursuing <strong>{getYearText(currentYear)} Year</strong> of 
          <strong> {getDepartmentFullName(department)}</strong> programme in this college 
          for the academic year <strong>2024-2025</strong>.
        </p>

        <p className="mb-4">
          This certificate is issued for the purpose of <strong className="text-blue-800">{purpose}</strong> 
          as requested by the student.
        </p>

        <p className="mb-4">
          He/She bears a good moral character and conduct during his/her course of study in this institution.
        </p>

        <p className="mb-6">
          I wish him/her all success in his/her future endeavors.
        </p>
      </div>

      {/* Footer with Signatures */}
      <div className="flex justify-between items-end mt-12">
        <div className="text-left">
          <p className="mb-2"><strong>Date:</strong> {dateIssued}</p>
          <p><strong>Place:</strong> Hosur</p>
        </div>
        
        <div className="text-right">
          <div className="mb-16"></div>
          <div className="border-t-2 border-black pt-2" style={{ minWidth: '200px' }}>
            <p className="font-semibold">HEAD OF THE DEPARTMENT</p>
            <p className="text-sm">{getDepartmentFullName(department)}</p>
            <p className="text-sm">Adhiyamaan College of Engineering</p>
          </div>
        </div>
      </div>

      {/* College Seal Area */}
      <div className="text-center mt-8">
        <div className="inline-block border-2 border-dashed border-gray-400 rounded-full p-8">
          <p className="text-sm text-gray-500">COLLEGE SEAL</p>
        </div>
      </div>
    </div>
  );
};

export default CertificateTemplate;