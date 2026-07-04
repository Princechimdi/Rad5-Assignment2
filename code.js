function cleanUsername(input) {
  return input.trim().toLowerCase().replaceAll(" ", "_");
}

console.log(cleanUsername("  Ada Lovelace  ")); 
