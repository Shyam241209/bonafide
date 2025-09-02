import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, FileText, Upload, User, GraduationCap, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import CertificateTemplate from "./CertificateTemplate";
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface FormData {
  personalInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    studentId: string;
  };
  programInfo: {
    selectedProgram: string;
    startDate: string;
    previousEducation: string;
    department: string;
    currentYear: string;
    purpose: string;
  };
  documents: {
    transcript: boolean;
    idProof: boolean;
    photo: boolean;
  };
}

const CertificateApplication = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    personalInfo: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      studentId: ""
    },
    programInfo: {
      selectedProgram: "",
      startDate: "",
      previousEducation: "",
      department: "",
      currentYear: "",
      purpose: ""
    },
    documents: {
      transcript: false,
      idProof: false,
      photo: false
    }
  });

  const { toast } = useToast();

  const certificateTypes = [
    {
      id: "bonafide-student",
      title: "Bonafide Student Certificate",
      purpose: "For bank loan, passport, visa applications",
      description: "Certificate confirming current student status and enrollment details"
    },
    {
      id: "bonafide-conduct",
      title: "Bonafide & Conduct Certificate", 
      purpose: "For job applications, higher studies",
      description: "Certificate of good conduct and character during the course of study"
    },
    {
      id: "bonafide-income",
      title: "Bonafide for Income Certificate",
      purpose: "For scholarship, fee concession applications",
      description: "Certificate for income verification and financial assistance"
    },
    {
      id: "bonafide-medical",
      title: "Bonafide for Medical Treatment",
      purpose: "For medical insurance, hospital admissions",
      description: "Certificate for medical treatment and insurance claims"
    }
  ];

  const updatePersonalInfo = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [field]: value
      }
    }));
  };

  const updateCertificateInfo = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      programInfo: {
        ...prev.programInfo,
        [field]: value
      }
    }));
  };

  const toggleDocument = (docType: keyof FormData["documents"]) => {
    setFormData(prev => ({
      ...prev,
      documents: {
        ...prev.documents,
        [docType]: !prev.documents[docType]
      }
    }));
  };

  const generateCertificate = async () => {
    // Create a temporary container for the certificate
    const tempContainer = document.createElement('div');
    tempContainer.style.position = 'absolute';
    tempContainer.style.left = '-9999px';
    tempContainer.style.top = '-9999px';
    document.body.appendChild(tempContainer);

    // Get current date
    const currentDate = new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });

    // Create certificate component
    const certificateElement = document.createElement('div');
    tempContainer.appendChild(certificateElement);

    // Import React and ReactDOM for rendering
    const React = (await import('react')).default;
    const ReactDOM = (await import('react-dom/client')).default;
    
    const root = ReactDOM.createRoot(certificateElement);
    
    const fullName = `${formData.personalInfo.firstName} ${formData.personalInfo.lastName}`;
    
    return new Promise<void>((resolve) => {
      root.render(
        React.createElement(CertificateTemplate, {
          studentName: fullName,
          studentId: formData.personalInfo.studentId,
          department: formData.programInfo.department,
          certificateType: formData.programInfo.selectedProgram,
          currentYear: formData.programInfo.currentYear,
          purpose: formData.programInfo.purpose,
          dateIssued: currentDate,
        })
      );

      // Wait for rendering to complete
      setTimeout(async () => {
        try {
          const canvas = await html2canvas(certificateElement, {
            scale: 2,
            useCORS: true,
            allowTaint: true,
            backgroundColor: '#ffffff',
            width: 800,
            height: 600
          });
          
          const imgData = canvas.toDataURL('image/png');
          const pdf = new jsPDF({
            orientation: 'landscape',
            unit: 'mm',
            format: 'a4'
          });
          
          const imgWidth = 297; // A4 landscape width in mm
          const imgHeight = (canvas.height * imgWidth) / canvas.width;
          
          pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
          
          // Generate filename with student details
          const filename = `Bonafide_Certificate_${formData.personalInfo.studentId}_${formData.personalInfo.firstName}_${formData.personalInfo.lastName}.pdf`;
          
          pdf.save(filename);
          
          // Cleanup
          document.body.removeChild(tempContainer);
          
          toast({
            title: "Certificate Generated Successfully!",
            description: "Your bonafide certificate has been generated and downloaded automatically.",
          });
          
          resolve();
        } catch (error) {
          console.error('Error generating certificate:', error);
          document.body.removeChild(tempContainer);
          toast({
            title: "Error Generating Certificate",
            description: "There was an error generating your certificate. Please try again.",
            variant: "destructive"
          });
          resolve();
        }
      }, 1000);
    });
  };

  const handleSubmit = async () => {
    await generateCertificate();
  };

  const progress = (currentStep / 3) * 100;

  return (
    <div className="min-h-screen bg-gradient-secondary">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <Card className="shadow-strong border-0 bg-gradient-primary text-primary-foreground">
            <CardContent className="p-8">
              <div className="flex items-center justify-between mb-4">
                <div className="w-20 h-20 bg-primary-foreground/10 rounded-full flex items-center justify-center">
                  <GraduationCap className="w-10 h-10" />
                </div>
                <div className="flex-1 mx-8">
                  <h1 className="text-3xl font-bold mb-2">
                    ADHIYAMAAN COLLEGE OF ENGINEERING
                  </h1>
                  <p className="text-lg opacity-90 mb-1">(An Autonomous Institution)</p>
                  <p className="text-base opacity-80">
                    DEPARTMENT OF COMPUTER SCIENCE AND ENGINEERING
                  </p>
                </div>
                <div className="w-20 h-20 bg-primary-foreground/10 rounded-full flex items-center justify-center">
                  <FileText className="w-10 h-10" />
                </div>
              </div>
              <div className="border-t border-primary-foreground/20 pt-4">
                <h2 className="text-xl font-semibold mb-2">Bonafide Certificate Application Portal</h2>
                <p className="opacity-90">
                  Apply for bonafide certificates for various official purposes
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Progress Bar */}
        <Card className="mb-8 shadow-medium border-0">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium">Application Progress</span>
              <span className="text-sm text-muted-foreground">{currentStep}/3 Steps</span>
            </div>
            <Progress value={progress} className="h-2" />
            <div className="flex justify-between mt-4">
              {["Personal Info", "Certificate Type", "Documents"].map((step, index) => (
                <div key={step} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    index + 1 <= currentStep ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                  }`}>
                    {index + 1 < currentStep ? <CheckCircle className="w-4 h-4" /> : index + 1}
                  </div>
                  <span className="ml-2 text-sm font-medium">{step}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Step Content */}
        <Card className="shadow-strong border-0">
          <CardHeader className="bg-gradient-primary text-primary-foreground">
            <CardTitle className="flex items-center">
              {currentStep === 1 && <User className="w-5 h-5 mr-2" />}
              {currentStep === 2 && <GraduationCap className="w-5 h-5 mr-2" />}
              {currentStep === 3 && <FileText className="w-5 h-5 mr-2" />}
              {currentStep === 1 && "Personal Information"}
              {currentStep === 2 && "Certificate Type Selection"}
              {currentStep === 3 && "Document Upload"}
            </CardTitle>
            <CardDescription className="text-primary-foreground/80">
              {currentStep === 1 && "Please provide your personal and academic details"}
              {currentStep === 2 && "Select the type of bonafide certificate required"}
              {currentStep === 3 && "Upload required documents for verification"}
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            {/* Step 1: Personal Information */}
            {currentStep === 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    value={formData.personalInfo.firstName}
                    onChange={(e) => updatePersonalInfo("firstName", e.target.value)}
                    placeholder="Enter your first name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    value={formData.personalInfo.lastName}
                    onChange={(e) => updatePersonalInfo("lastName", e.target.value)}
                    placeholder="Enter your last name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.personalInfo.email}
                    onChange={(e) => updatePersonalInfo("email", e.target.value)}
                    placeholder="your.email@example.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    value={formData.personalInfo.phone}
                    onChange={(e) => updatePersonalInfo("phone", e.target.value)}
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="studentId">Student ID / Register Number</Label>
                  <Input
                    id="studentId"
                    value={formData.personalInfo.studentId}
                    onChange={(e) => updatePersonalInfo("studentId", e.target.value)}
                    placeholder="e.g., 20CS001, 19IT015"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
                  <Select
                    value={formData.programInfo.department || ""}
                    onValueChange={(value) => updateCertificateInfo("department", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select your department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cse">Computer Science and Engineering</SelectItem>
                      <SelectItem value="ece">Electronics and Communication Engineering</SelectItem>
                      <SelectItem value="eee">Electrical and Electronics Engineering</SelectItem>
                      <SelectItem value="mech">Mechanical Engineering</SelectItem>
                      <SelectItem value="civil">Civil Engineering</SelectItem>
                      <SelectItem value="it">Information Technology</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}

            {/* Step 2: Certificate Type Selection */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label>Select Bonafide Certificate Type</Label>
                  <div className="grid grid-cols-1 gap-4">
                    {certificateTypes.map((cert) => (
                      <Card
                        key={cert.id}
                        className={`cursor-pointer transition-all hover:shadow-medium ${
                          formData.programInfo.selectedProgram === cert.id
                            ? 'ring-2 ring-primary bg-primary/5'
                            : ''
                        }`}
                        onClick={() => updateCertificateInfo("selectedProgram", cert.id)}
                      >
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between mb-3">
                            <h3 className="font-semibold text-lg">{cert.title}</h3>
                            <Badge variant="outline" className="ml-2">{cert.purpose}</Badge>
                          </div>
                          <p className="text-muted-foreground">{cert.description}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="currentYear">Current Academic Year</Label>
                    <Select
                      value={formData.programInfo.currentYear || ""}
                      onValueChange={(value) => updateCertificateInfo("currentYear", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select current year" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">First Year</SelectItem>
                        <SelectItem value="2">Second Year</SelectItem>
                        <SelectItem value="3">Third Year</SelectItem>
                        <SelectItem value="4">Fourth Year</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="purpose">Purpose of Certificate</Label>
                    <Textarea
                      id="purpose"
                      value={formData.programInfo.purpose || ""}
                      onChange={(e) => updateCertificateInfo("purpose", e.target.value)}
                      placeholder="Please specify the purpose for which you need this certificate (e.g., Bank loan application, Passport verification, etc.)"
                      rows={3}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Document Upload */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="text-center p-8 border-2 border-dashed border-border rounded-lg bg-muted/50">
                  <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Document Upload Area</h3>
                  <p className="text-muted-foreground">Upload your required documents below</p>
                </div>

                <div className="space-y-4">
                  {[
                    { key: "transcript", label: "Fee Receipt / Hall Ticket", required: true },
                    { key: "idProof", label: "Aadhaar Card / Government ID", required: true },
                    { key: "photo", label: "Passport Size Photo", required: true }
                  ].map((doc) => (
                    <Card key={doc.key} className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className={`w-4 h-4 rounded border-2 flex items-center justify-center ${
                            formData.documents[doc.key as keyof FormData["documents"]]
                              ? 'bg-primary border-primary'
                              : 'border-border'
                          }`}>
                            {formData.documents[doc.key as keyof FormData["documents"]] && (
                              <CheckCircle className="w-3 h-3 text-primary-foreground" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium">{doc.label}</p>
                            <p className="text-sm text-muted-foreground">
                              {doc.required ? "Required" : "Optional"}
                            </p>
                          </div>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => toggleDocument(doc.key as keyof FormData["documents"])}
                        >
                          {formData.documents[doc.key as keyof FormData["documents"]] ? "Uploaded" : "Upload"}
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={() => setCurrentStep(prev => Math.max(1, prev - 1))}
            disabled={currentStep === 1}
          >
            Previous
          </Button>
          <Button
            onClick={() => {
              if (currentStep === 3) {
                handleSubmit();
              } else {
                setCurrentStep(prev => Math.min(3, prev + 1));
              }
            }}
            className="bg-gradient-primary hover:opacity-90 flex items-center gap-2"
          >
            {currentStep === 3 && <Download className="w-4 h-4" />}
            {currentStep === 3 ? "Generate & Download Certificate" : "Next"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CertificateApplication;