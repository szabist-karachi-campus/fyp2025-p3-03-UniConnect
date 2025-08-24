import React, { useEffect, useState, useMemo } from "react";
import {
  FaFilter,
  FaHeart,
  FaRegHeart,
  FaSearch,
  FaTimes,
} from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";
import api from "../../utils/api";
import convertDate from "../../utils/convertDate";
import PlaceholderImage from "../../assets/placeholder-image.jpg";
import { programOptions, cityOptions } from "../Institute/data";

const ITEMS_PER_PAGE = 6;

const InstituteListing = () => {
  const { pathname } = useLocation();
  const [institutes, setInstitutes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    HasScholarship: false,
    financialAidAvailable: false,
    selectedPrograms: [],
    selectedCities: [],
  });
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [availablePrograms, setAvailablePrograms] = useState([]);
  const [availableCities, setAvailableCities] = useState([]);

  useEffect(() => {
    getInstitutesListing();
  }, [pathname]);

  const getInstitutesListing = async () => {
    const response = await api.get(
      pathname === "/student/institutes"
        ? "/student/instituteprofiles"
        : "/student/favorites"
    );

    setInstitutes(response.data);

    // Extract unique programs and cities from the institutes data
    const programs = new Set();
    const cities = new Set();

    response.data.forEach((institute) => {
      // Add city if it exists
      if (institute.city) {
        cities.add(institute.city);
      }

      // Add programs if they exist
      if (institute.programs && Array.isArray(institute.programs)) {
        institute.programs.forEach((program) => {
          if (program.programName) {
            programs.add(program.programName);
          }
        });
      }
    });

    setAvailablePrograms(Array.from(programs).sort());
    setAvailableCities(Array.from(cities).sort());
  };

  const markInstituteFav = async (instituteId) => {
    await api.post(`/student/favorite/${instituteId}`);
    getInstitutesListing();
  };

  const getImageUrl = (path) => {
    if (!path) return PlaceholderImage;
    return `${import.meta.env.VITE_API_URL}/${path.replace(/\\/g, "/")}`;
  };

  const handleFilterChange = (filterName, value) => {
    setFilters((prevFilters) => ({
      ...prevFilters,
      [filterName]: value,
    }));
    setCurrentPage(1); // Reset to first page when filters change
  };

  const handleProgramFilter = (program) => {
    setFilters((prevFilters) => {
      const selectedPrograms = prevFilters.selectedPrograms.includes(program)
        ? prevFilters.selectedPrograms.filter((p) => p !== program)
        : [...prevFilters.selectedPrograms, program];

      return {
        ...prevFilters,
        selectedPrograms,
      };
    });
    setCurrentPage(1);
  };

  const handleCityFilter = (city) => {
    setFilters((prevFilters) => {
      const selectedCities = prevFilters.selectedCities.includes(city)
        ? prevFilters.selectedCities.filter((c) => c !== city)
        : [...prevFilters.selectedCities, city];

      return {
        ...prevFilters,
        selectedCities,
      };
    });
    setCurrentPage(1);
  };

  const clearAllFilters = () => {
    setFilters({
      HasScholarship: false,
      financialAidAvailable: false,
      selectedPrograms: [],
      selectedCities: [],
    });
    setSearchTerm("");
    setCurrentPage(1);
  };

  const filteredInstitutes = useMemo(() => {
    return institutes.filter((institute) => {
      const matchesSearch = institute.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesScholarship =
        !filters.HasScholarship || institute.HasScholarship;
      const matchesFinancialAid =
        !filters.financialAidAvailable || institute.financialAidAvailable;

      // Program filter
      const matchesPrograms =
        filters.selectedPrograms.length === 0 ||
        (institute.programs &&
          institute.programs.some((program) =>
            filters.selectedPrograms.includes(program.programName)
          ));

      // City filter
      const matchesCity =
        filters.selectedCities.length === 0 ||
        filters.selectedCities.includes(institute.city);

      return (
        matchesSearch &&
        matchesScholarship &&
        matchesFinancialAid &&
        matchesPrograms &&
        matchesCity
      );
    });
  }, [institutes, searchTerm, filters]);

  const indexOfLastInstitute = currentPage * ITEMS_PER_PAGE;
  const indexOfFirstInstitute = indexOfLastInstitute - ITEMS_PER_PAGE;
  const currentInstitutes = filteredInstitutes.slice(
    indexOfFirstInstitute,
    indexOfLastInstitute
  );
  const totalPages = Math.ceil(filteredInstitutes.length / ITEMS_PER_PAGE);

  if (institutes.length === 0) {
    return (
      <div className="flex justify-center items-center w-full h-screen text-2xl font-bold">
        There are no institutes available!
      </div>
    );
  }

  return (
    <div className="container mx-auto p-8">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Institutes</h1>
        <div className="flex items-center space-x-2">
          <button
            onClick={clearAllFilters}
            className="flex items-center space-x-2 bg-red-100 hover:bg-red-200 text-red-700 px-4 py-2 rounded-md transition duration-300"
          >
            <FaTimes />
            <span>Clear All</span>
          </button>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-md transition duration-300"
          >
            <FaFilter />
            <span>Filters</span>
          </button>
        </div>
      </div>

      {showFilters && (
        <div className="mb-4 p-4 border border-gray-300 rounded-md">
          <h2 className="text-lg font-semibold mb-4">Filters</h2>

          {/* Basic Filters */}
          <div className="mb-6">
            <h3 className="text-md font-medium mb-2">Basic Filters</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={filters.HasScholarship}
                  onChange={(e) =>
                    handleFilterChange("HasScholarship", e.target.checked)
                  }
                  className="form-checkbox text-primaryColor"
                />
                <span>Scholarship Available</span>
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={filters.financialAidAvailable}
                  onChange={(e) =>
                    handleFilterChange(
                      "financialAidAvailable",
                      e.target.checked
                    )
                  }
                  className="form-checkbox text-primaryColor"
                />
                <span>Financial Aid Available</span>
              </label>
            </div>
          </div>

          {/* Program Filters */}
          <div className="mb-6">
            <h3 className="text-md font-medium mb-2">Filter by Programs</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 max-h-40 overflow-y-auto">
              {availablePrograms.map((program) => (
                <label
                  key={program}
                  className="flex items-center space-x-2 text-sm"
                >
                  <input
                    type="checkbox"
                    checked={filters.selectedPrograms.includes(program)}
                    onChange={() => handleProgramFilter(program)}
                    className="form-checkbox text-primaryColor"
                  />
                  <span className="truncate" title={program}>
                    {program}
                  </span>
                </label>
              ))}
            </div>
            {filters.selectedPrograms.length > 0 && (
              <div className="mt-2">
                <span className="text-sm text-gray-600">Selected: </span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {filters.selectedPrograms.map((program) => (
                    <span
                      key={program}
                      className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-primaryColor text-white"
                    >
                      {program}
                      <button
                        onClick={() => handleProgramFilter(program)}
                        className="ml-1 hover:bg-red-600 rounded-full p-0.5"
                      >
                        <FaTimes size={8} />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* City Filters */}
          <div className="mb-4">
            <h3 className="text-md font-medium mb-2">Filter by Cities</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 max-h-32 overflow-y-auto">
              {availableCities.map((city) => (
                <label
                  key={city}
                  className="flex items-center space-x-2 text-sm"
                >
                  <input
                    type="checkbox"
                    checked={filters.selectedCities.includes(city)}
                    onChange={() => handleCityFilter(city)}
                    className="form-checkbox text-primaryColor"
                  />
                  <span>{city}</span>
                </label>
              ))}
            </div>
            {filters.selectedCities.length > 0 && (
              <div className="mt-2">
                <span className="text-sm text-gray-600">Selected: </span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {filters.selectedCities.map((city) => (
                    <span
                      key={city}
                      className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-secondaryColor text-white"
                    >
                      {city}
                      <button
                        onClick={() => handleCityFilter(city)}
                        className="ml-1 hover:bg-red-600 rounded-full p-0.5"
                      >
                        <FaTimes size={8} />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="mb-4 relative">
        <input
          type="text"
          placeholder="Search institutes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-2 pl-10 border rounded-md outline-primaryColor outline-1"
        />
        <FaSearch className="absolute left-3 top-3 text-gray-400" />
      </div>

      {/* Active Filters Summary */}
      {(searchTerm ||
        filters.HasScholarship ||
        filters.financialAidAvailable ||
        filters.selectedPrograms.length > 0 ||
        filters.selectedCities.length > 0) && (
        <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-md">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-blue-800">
              Active Filters ({filteredInstitutes.length} results)
            </span>
            <button
              onClick={clearAllFilters}
              className="text-xs text-blue-600 hover:text-blue-800 underline"
            >
              Clear All
            </button>
          </div>
          <div className="flex flex-wrap gap-2 mt-2">
            {searchTerm && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-800">
                Search: "{searchTerm}"
                <button
                  onClick={() => setSearchTerm("")}
                  className="ml-1 hover:bg-blue-200 rounded-full p-0.5"
                >
                  <FaTimes size={8} />
                </button>
              </span>
            )}
            {filters.HasScholarship && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">
                Scholarship
                <button
                  onClick={() => handleFilterChange("HasScholarship", false)}
                  className="ml-1 hover:bg-green-200 rounded-full p-0.5"
                >
                  <FaTimes size={8} />
                </button>
              </span>
            )}
            {filters.financialAidAvailable && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-800">
                Financial Aid
                <button
                  onClick={() =>
                    handleFilterChange("financialAidAvailable", false)
                  }
                  className="ml-1 hover:bg-blue-200 rounded-full p-0.5"
                >
                  <FaTimes size={8} />
                </button>
              </span>
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {currentInstitutes.length ? (
          currentInstitutes.map((institute) => (
            <div key={institute.id} className="p-4 border rounded shadow-md">
              <img
                src={getImageUrl(institute.profilePicture)}
                alt={institute.name}
                className="w-full h-48 object-contain mb-4 rounded"
              />
              <h2 className="text-xl font-bold mb-2">{institute.name}</h2>

              {/* City Information */}
              {institute.city && (
                <div className="mb-2">
                  <span className="font-semibold">City:</span>{" "}
                  <span className="text-gray-600">{institute.city}</span>
                </div>
              )}

              <div className="mb-2">
                <span className="font-semibold">Application Deadline:</span>{" "}
                {convertDate(institute.applicationDeadline)}
              </div>

              {/* Programs Information */}
              {institute.programs && institute.programs.length > 0 && (
                <div className="mb-2">
                  <span className="font-semibold">Programs:</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {institute.programs.slice(0, 3).map((program, index) => (
                      <span
                        key={index}
                        className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded"
                        title={program.programName}
                      >
                        {program.programName.length > 20
                          ? `${program.programName.substring(0, 20)}...`
                          : program.programName}
                      </span>
                    ))}
                    {institute.programs.length > 3 && (
                      <span className="bg-gray-200 text-gray-600 text-xs px-2 py-1 rounded">
                        +{institute.programs.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              )}

              <div className="mb-2">
                {institute.HasScholarship && (
                  <span className="bg-green-100 text-green-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded">
                    Scholarship
                  </span>
                )}
                {institute.financialAidAvailable && (
                  <span className="bg-blue-100 text-blue-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded">
                    Financial Aid
                  </span>
                )}
              </div>
              <div className="flex justify-between items-center">
                <Link
                  to={`/student/institute/${institute.id}`}
                  className="mt-2 inline-block bg-secondaryColor hover:bg-primaryColor text-white px-4 py-2 rounded transition duration-300"
                >
                  View Details
                </Link>
                <button
                  className="cursor-pointer"
                  onClick={() => markInstituteFav(institute.id)}
                  aria-label={
                    institute.favourite
                      ? "Remove from favorites"
                      : "Add to favorites"
                  }
                >
                  {institute.favourite ? (
                    <FaHeart className="text-red-600" />
                  ) : (
                    <FaRegHeart />
                  )}
                </button>
              </div>
            </div>
          ))
        ) : (
          <div>Institute not found!</div>
        )}
      </div>
      {filteredInstitutes.length > 0 && (
        <div className="mt-8 flex justify-center">
          <nav aria-label="Institutes pagination">
            <ul className="flex space-x-2">
              <li>
                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(prev - 1, 1))
                  }
                  disabled={currentPage === 1}
                  className="px-3 py-1 rounded bg-gray-200 text-gray-700 disabled:opacity-50"
                  aria-label="Previous page"
                >
                  Previous
                </button>
              </li>
              {[...Array(totalPages)].map((_, index) => (
                <li key={index}>
                  <button
                    onClick={() => setCurrentPage(index + 1)}
                    className={`px-3 py-1 rounded ${
                      currentPage === index + 1
                        ? "bg-primaryColor text-white"
                        : "bg-gray-200 text-gray-700"
                    }`}
                    aria-label={`Page ${index + 1}`}
                    aria-current={
                      currentPage === index + 1 ? "page" : undefined
                    }
                  >
                    {index + 1}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                  }
                  disabled={currentPage === totalPages}
                  className="px-3 py-1 rounded bg-gray-200 text-gray-700 disabled:opacity-50"
                  aria-label="Next page"
                >
                  Next
                </button>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </div>
  );
};

export default InstituteListing;
