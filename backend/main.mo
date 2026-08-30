import Storage "blob-storage/Storage";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import MixinStorage "blob-storage/Mixin";

actor {
  include MixinStorage();

  public type Crop = {
    #rice;
    #millet;
    #wheat;
    #tomato;
    #nonCrop;
  };

  public type Disease = {
    id : Text;
    name : Text;
    crop : Crop;
    symptoms : [Text];
    prevention : [Text];
    treatments : [Text];
    recommendations : [Text];
  };

  module Disease {
    public type DiseaseInput = {
      id : Text;
      name : Text;
      crop : Crop;
      symptoms : [Text];
      prevention : [Text];
      treatments : [Text];
      recommendations : [Text];
    };

    public func fromInput(input : DiseaseInput) : Disease {
      {
        id = input.id;
        name = input.name;
        crop = input.crop;
        symptoms = input.symptoms;
        prevention = input.prevention;
        treatments = input.treatments;
        recommendations = input.recommendations;
      };
    };
  };

  public type DiseaseInfo = {
    disease : Disease;
    confidence : Float;
    treatments : [Text];
    visualDiagnosis : Text;
    recommendations : [Text];
    symptoms : [Text];
    visualCue : Text;
  };

  public type DiseaseInfoInput = {
    disease : Disease;
    confidence : Float;
    treatments : [Text];
    visualDiagnosis : Text;
    recommendations : [Text];
    symptoms : [Text];
    visualCue : Text;
  };

  public type DiseaseResult = {
    disease : ?Disease; // Use Option here
    confidence : Float;
  };

  public type IdentificationResult = {
    diseaseId : Text;
    confidence : Float;
    visualDiagnosis : Text;
    recommendations : [Text];
    symptoms : [Text];
    visualCue : Text;
    diseaseInfo : DiseaseInfo;
  };

  public type IdentificationInput = {
    diseaseId : Text;
    confidence : Float;
    visualDiagnosis : Text;
    recommendations : [Text];
    symptoms : [Text];
    visualCue : Text;
    diseaseInfo : DiseaseInfo;
  };

  public type DiseaseDetectionInput = {
    diseaseId : Text;
    confidence : Float;
  };

  public type DiseaseDetection = {
    diseaseId : Text;
    confidence : Float;
  };

  public type DiseaseDetectionResult = { #found : DiseaseDetection; #notFound };

  let diseases = Map.empty<Text, Disease>();

  var riceBlight : Disease = {
    id = "riceBlight";
    name = "African Rice Blight";
    crop = #rice;
    symptoms = [
      "Yellowing and wilting of leaves",
      "Water-soaked lesions on leaves",
      "Presence of dried, yellow leaf droplets",
      "Rapid leaf tip dieback",
      "Systematic plant wilting",
      "Yellowing of infected leaves",
      "Vascular tissues turn brown",
      "Loss of turgidity in whole plants",
    ];
    prevention = [
      "Avoid using contaminated planting material",
      "Prevent irrigation of surrounding fields",
      "Protect crops from wind and water damage",
      "Flood paddy fields for 10 days during the dry season",
    ];
    treatments = [
      "Use pathogen-free seeds",
      "Select disease-resistant cultivars",
      "Rotate crops effectively",
      "Implement strict quarantine measures",
      "Use fungicides like copper-based sprays or Streptomycin for seed treatments ",
    ];
    recommendations = [
      "Use certified seeds from trusted sources",
      "Flood paddy fields after weeds have emerged",
      "Surface farm drainages to prevent disease spread",
      "Rotate rice with non-host crops to break the disease cycle",
      "Apply appropriate fungicides ",
      "Maintain field hygiene and sanitation to reduce pathogen load",
    ];
  };

  var riceSheathRot : Disease = {
    id = "riceSheathRot";
    name = "Wheat Sheath Rot";
    crop = #rice;
    symptoms = [
      "Light brown leaf sheaths cover panicles",
      "Brown margins with fuzzy sporulation",
      "Dark brown, lightly covered grain tissues",
      "Yellowing leaves near the base due to infection",
    ];
    prevention = [
      "Avoid prolonged drought stress",
      "Use disease-free seed material",
      "Inspect fields regularly for early signs",
      "Deters crop rotation and reduces pathogen viability",
    ];
    treatments = [
      "Use cereal cultivars with partial resistance",
      "Apply fungicides (Cymoxanil, metalaxyl) to immature seeds",
      "Practice field hygiene and remove infected debris",
    ];
    recommendations = [
      "Maintain optimal irrigation practices",
      "Rotate crops to minimize disease pressure",
      "Use certified, pathogen-free seeds",
      "Apply appropriate fungicides during critical growth stages",
      "Remove and destroy infected plant material",
    ];
  };

  var wheatBrownRust : Disease = {
    id = "wheatBrownRust";
    name = "Brown Wheat Leaf Rust";
    crop = #wheat;
    symptoms = [
      "Small, circular brown patches on leaves",
      "Patches may have a yellow halo",
      "Dusty pustules forming on leaf surfaces",
      "Yellowing and browning of tissues",
      "Heavy leaf loss in severe cases",
    ];
    prevention = [
      "Use fungal-resistant cultivars",
      "Choose slow-rusting wheat varieties",
      "Maintain proper crop rotation practices",
      "Monitor for early leaf rust signs",
    ];
    treatments = [
      "Apply seed treatment fungicides in the fall",
      "Frequent foliar fungicide applications during growth",
      "Use herbicides to control volunteer wheat plants",
      "Burn infected crop residue after harvest",
    ];
    recommendations = [
      "Implement regular field inspections",
      "Apply fungicides based on disease thresholds",
      "Remove volunteer wheat plants from fields",
      "Burn infected residue to reduce inoculum",
      "Rotate crops to break disease cycles",
    ];
  };

  var tomatoFruitSpot : Disease = {
    id = "tomatoFruitSpot";
    name = "Tomato Fruit Spot";
    crop = #tomato;
    symptoms = [
      "Small, circular brown spots on leaves and fruit",
      "Water-soaked edges on lesions",
      "Concentric ring patterns",
      "Blighted leaf and stem lesions",
      "Defoliation at terminal stages",
    ];
    prevention = [
      "Maintain proper plant distance",
      "Use disease-resistant varieties",
      "Practice crop rotation and field sanitation",
      "Avoid overhead irrigation",
    ];
    treatments = [
      "Treat seeds with Dithane Z-78 for 24 minutes before sowing",
      "Apply Bordeaux mixture at 0.4% rate to seedlings",
      "Stem scarification before transplantation",
      "Apply Zineb fungicides before disease establishment",
      "Weekly sprays with Bordeaux mixture at 0.4% rate",
    ];
    recommendations = [
      "Remove and destroy infected plant debris",
      "Implement strict sanitation measures",
      "Use appropriate fungicides as preventive measures",
      "Maintain optimal growing conditions",
      "Rotate crops regularly to minimize disease pressure",
    ];
  };

  var nonPlant : Disease = {
    id = "nonPlant";
    name = "No Plant Detected";
    crop = #nonCrop;
    symptoms = [""];
    prevention = [""];
    treatments = [
      "Enhance lighting and image clarity for accurate detection",
      "Ensure proper plant visibility before capturing images",
      "Implement image stabilization to reduce blurriness",
      "Consult agricultural experts for accurate plant identification in images",
    ];
    recommendations = [
      "Verify images have clear, focused plant subjects",
      "Scan images for disease symptoms using AI-based algorithms",
      "Automate plant identification and classification processes",
      "Save images with accurate identification results for future reference",
    ];
  };

  var maizeAnthracnose : Disease = {
    id = "maizeAnthracnose";
    name = "Maize Leaf Anthracnose";
    crop = #millet;
    symptoms = [
      "Small, dusky spots with irregular margins",
      "Randomly scattered infected areas",
      "Reddish-brown necrosis in leaf bases",
      "Expansion of brown patches on leaves",
    ];
    prevention = [
      "Optimal planting times to avoid disease peaks",
      "Use of resistant maize varieties in disease-prone areas",
      "Implement crop rotation with non-host crops",
      "Apply advanced agricultural practices for late planting season management",
    ];
    treatments = [
      "Apply copper-based fungicides regularly",
      "Increase plant distances for better air circulation",
      "Night leaf cleaning to prevent disease spread",
      "Combine fungicides with proper nutritional support for effective control",
    ];
    recommendations = [
      "Monitor fields for early signs and symptoms",
      "Implement integrated pest management strategies",
      "Combine fungicides with resistant cultivars",
      "Remove and destroy infected plant debris",
    ];
  };

  var systemHealthy : Disease = {
    id = "systemHealthy";
    name = "System Healthy - No Disease Detected";
    crop = #nonCrop;
    symptoms = [
      "Regular leaf growth patterns observed",
      "Identification of normal plant characteristics",
    ];
    prevention = [
      "Ensure ongoing monitoring for disease prevention",
      "Follow good agricultural practices to maintain plant health",
    ];
    treatments = [
      "No immediate treatment required while maintaining vigilance",
      "Continue routine care for healthy plants",
      "Monitor healthy plants according to best practices",
    ];
    recommendations = [
      "Maintain regular monitoring schedules",
      "Apply preventive measures as necessary",
      "Continue routine care for healthy plants",
    ];
  };

  var healthy : Disease = {
    id = "healthy";
    name = "Healthy";
    crop = #nonCrop;
    symptoms = [
      "Green, vibrant leaves",
      "Normal growth patterns observed",
    ];
    prevention = [
      "Regular monitoring for early disease detection",
    ];
    treatments = [
      "No treatment needed",
    ];
    recommendations = [
      "Maintain healthy plants with proper care and monitoring",
    ];
  };

  var milletDownyBlight : Disease = {
    id = "milletDownyBlight";
    name = "Millet Downy Blight";
    crop = #millet;
    symptoms = [
      "Powdery white fungal growth on leaf surfaces",
      "Irregular brown patches spreading rapidly",
      "Millet 'smut' eggs observed sporadically",
      "Water-filled leaf blisters and wilting",
      "White leaf powder formed by fungal vegetative filaments",
    ];
    prevention = [
      "Rotate crops to break pest cycles",
      "Enhance surface water drainage to prevent disease retention",
      "Use resistant host plants for new plantings",
    ];
    treatments = [
      "Apply fungicides like azoxystrobin",
      "Early treatment to prevent severe infestations",
    ];
    recommendations = [
      "Contact experts or email for advanced analysis",
      "Implement deep-root watering systems",
    ];
  };

  let allDiseases : [Disease] = [
    riceBlight,
    riceSheathRot,
    wheatBrownRust,
    tomatoFruitSpot,
    milletDownyBlight,
    nonPlant,
    systemHealthy,
    healthy,
    maizeAnthracnose,
  ];

  for (disease in allDiseases.values()) {
    diseases.add(disease.id, disease);
  };

  public shared ({ caller }) func updateDisease(input : Disease.DiseaseInput) : async () {
    let disease = Disease.fromInput(input);
    diseases.add(disease.id, disease);
  };

  public query ({ caller }) func getDisease(id : Text) : async Disease {
    switch (diseases.get(id)) {
      case (null) { healthy };
      case (?disease) { disease };
    };
  };

  public query ({ caller }) func getAllDiseases() : async [Disease] {
    diseases.values().toArray();
  };

  public shared ({ caller }) func identifyDisease(path : Text) : async DiseaseResult {
    let diseaseDetectionResult : DiseaseDetectionResult = verifyImage();
    switch (diseaseDetectionResult) {
      case (#notFound) { { disease = null; confidence = 0.0 } };
      case (#found(foundDisease)) {
        { disease = await findDisease(foundDisease.diseaseId); confidence = foundDisease.confidence };
      };
    };
  };

  public shared ({ caller }) func findDisease(diseaseId : Text) : async ?Disease {
    diseases.get(diseaseId);
  };

  public shared ({ caller }) func confirmId(input : DiseaseDetectionInput) : async DiseaseDetection {
    let detection = {
      diseaseId = input.diseaseId;
      confidence = input.confidence;
    };
    detection;
  };

  public query ({ caller }) func getDiseaseInfo(input : DiseaseInfoInput) : async DiseaseInfo {
    let diseaseInfo = {
      disease = input.disease;
      confidence = input.confidence;
      treatments = input.treatments;
      visualDiagnosis = input.visualDiagnosis;
      recommendations = input.recommendations;
      symptoms = input.symptoms;
      visualCue = input.visualCue;
    };
    diseaseInfo;
  };

  public query ({ caller }) func getIdentificationResult(input : IdentificationInput) : async IdentificationResult {
    let identificationResult = {
      diseaseId = input.diseaseId;
      confidence = input.confidence;
      visualDiagnosis = input.visualDiagnosis;
      recommendations = input.recommendations;
      symptoms = input.symptoms;
      visualCue = input.visualCue;
      diseaseInfo = input.diseaseInfo;
    };
    identificationResult;
  };

  func verifyImage() : DiseaseDetectionResult {
    #notFound;
  };
};
