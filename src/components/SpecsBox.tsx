interface SpecsBoxProps {
  specs: Record<string, string>;
}

export function SpecsBox({ specs }: SpecsBoxProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {Object.entries(specs).map(([key, value]) => (
        <div
          key={key}
          className="bg-gradient-to-br from-gray-50 to-white border border-[#C9C9C9]/30 rounded-xl p-5 hover:border-[#1E90FF]/50 transition-all duration-300"
        >
          <div className="text-sm text-[#C9C9C9] font-medium mb-1">{key}</div>
          <div className="text-base text-[#3A3A3A] font-semibold">{value}</div>
        </div>
      ))}
    </div>
  );
}
