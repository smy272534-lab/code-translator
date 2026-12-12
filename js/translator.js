(() => {
  const SAMPLE_CODES = {
    cpp: `#include <iostream>
using namespace std;

int addNumbers(int a, int b) {
    return a + b;
}

int main() {
    int x = 10;
    int y = 20;
    cout << "Sum: " << addNumbers(x, y) << endl;
    return 0;
}`,
    java: `public class Main {
    public static int addNumbers(int a, int b) {
        return a + b;
    }

    public static void main(String[] args) {
        int x = 10;
        int y = 20;
        System.out.println("Sum: " + addNumbers(x, y));
    }
}`,
    python: `def add_numbers(a: int, b: int) -> int:
    return a + b


def main() -> None:
    x = 10
    y = 20
    print(f"Sum: {add_numbers(x, y)}")


if __name__ == "__main__":
    main()`,
    javascript: `function addNumbers(a, b) {
  return a + b;
}

function main() {
  const x = 10;
  const y = 20;
  console.log(\`Sum: \${addNumbers(x, y)}\`);
}

main();`,
    csharp: `using System;

class Program {
    static int AddNumbers(int a, int b) {
        return a + b;
    }

    static void Main() {
        int x = 10;
        int y = 20;
        Console.WriteLine($"Sum: {AddNumbers(x, y)}");
    }
}`
  };

  function getSampleCode(lang) {
    return SAMPLE_CODES[lang] || SAMPLE_CODES.cpp;
  }

  function buildAnalysis(sourceLang, targetLang) {
    const differences = [];
    const notes = [];

    if (sourceLang === targetLang) {
      differences.push("اللغة المصدر واللغة الهدف متطابقتان، لذا لم تتغير البنية أو الصياغة البرمجية.");
      notes.push("اختر لغة هدف مختلفة لمقارنة الفروقات في الأنواع، الإدخال/الإخراج، أو إدارة الذاكرة.");
      return { differences, notes };
    }

    // فروقات البنية والتنفيذ
    if (targetLang === "java") {
      differences.push("في Java يجب وضع الدوال والمنطق البرمجي داخل صنف (Class) مع نقطة بداية محددة هي main.");
      differences.push("تُستبدل عبارات الإخراج مثل cout بـ System.out.println وتنتهي الجمل بفاصلة منقوطة (;).");
      notes.push("تعمل Java فوق JVM وتعتمد على جامع القمامة (Garbage Collector) بدلاً من الإدارة اليدوية للذاكرة.");
      notes.push("تأكد من أن اسم الملف يطابق اسم الصنف العام (Public Class) عند التشغيل.");
    } else if (targetLang === "python") {
      differences.push("تعتمد Python على المسافات البادئة (Indentation) لتحديد الكتل البرمجية بدلاً من الأقواس المعقوفة {}.");
      differences.push("لا تحتاج إلى الفاصلة المنقوطة (;) وتستخدم def لتعريف الدوال وprint للطباعة.");
      notes.push("الأنواع في Python ديناميكية (Dynamic Typing)؛ راجع التحويلات الرقمية أو النصية عند التعامل مع مدخلات المستخدم.");
      notes.push("تلميح الأنواع (Type Hints) اختياري ولا يفرض قيوداً صارمة وقت التشغيل.");
    } else if (targetLang === "javascript") {
      differences.push("تستخدم JavaScript الدوال بـ function أو الدوال السهمية مع console.log للطباعة.");
      differences.push("تُعرّف المتغيرات عادةً بـ const أو let بدلاً من تحديد أنواع الأعداد الصحيحة مثل int.");
      notes.push("الأرقام في JavaScript جميعها من نوع IEEE 754 floating-point؛ انتبه لدقة الأعداد الكبيرة أو العمليات الحسابية الخاصة.");
      notes.push("إذا كنت تنقل منطقاً غير متزامن أو إدخالاً من الطرفية، قد تحتاج إلى واجهات Node.js أو المتصفح.");
    } else if (targetLang === "csharp") {
      differences.push("يعتمد C# على نطاقات الأسماء (namespaces) والصنف (class) مع Console.WriteLine للطباعة.");
      differences.push("تُكتب أسماء الدوال غالباً بأسلوب PascalCase وتنتهي الجمل بفاصلة منقوطة (;).");
      notes.push("يدير .NET CLR الذاكرة تلقائياً، وتختلف بعض المكتبات القياسية عن مكتبات C++ القياسية.");
    } else if (targetLang === "cpp") {
      differences.push("تستخدم C++ التضمين بالمكاتب (#include) مثل <iostream> ودالة main كنقطة دخول رئيسية.");
      differences.push("تعتمد على التصريح الصريح بالأنواع والفاصلة المنقوطة (;) في نهاية العبارات.");
      notes.push("انتبه لإدارة الذاكرة والمؤشرات (Pointers) أو المراجع (References) عند توسيع الكود.");
      notes.push("تأكد من تضمين الرؤوس المناسبة مثل <string> أو <vector> عند استخدام النصوص أو المصفوفات الديناميكية.");
    }

    differences.push(`تم تحويل الكود من ${sourceLang.toUpperCase()} إلى ${targetLang.toUpperCase()} مع الحفاظ على تسلسل العمليات الأساسي.`);
    notes.push("هذا التحويل مساعد تعليمي سريع؛ يُنصح بمراجعة الحالات الحدية (Edge Cases) والأنواع قبل الاعتماد عليه في مشروع إنتاجي.");

    return { differences, notes };
  }

  function convertCode(sourceCode, sourceLang, targetLang) {
    const trimmed = sourceCode.trim();
    const effectiveSource = trimmed || getSampleCode(sourceLang);

    if (sourceLang === targetLang) {
      return {
        convertedCode: effectiveSource,
        ...buildAnalysis(sourceLang, targetLang)
      };
    }

    // تحويل ذكي قائم على الأنماط الشائعة للدوال والطباعة والمتغيرات البسيطة
    let output = effectiveSource;

    if (sourceLang === "cpp" && targetLang === "java") {
      output = effectiveSource
        .replace(/#include\s*<iostream>\s*/g, "")
        .replace(/using\s+namespace\s+std;\s*/g, "")
        .replace(/\bcout\s*<<\s*("[^"]*")\s*<<\s*([^<\n;]+)\s*<<\s*endl\s*;/g, "System.out.println($1 + $2);")
        .replace(/\bcout\s*<<\s*([^;\n]+)\s*<<\s*endl\s*;/g, "System.out.println($1);")
        .replace(/\bcout\s*<<\s*([^;\n]+)\s*;/g, "System.out.print($1);")
        .replace(/\bint\s+([a-zA-Z_]\w*)\s*\(([^)]*)\)\s*\{/g, (_, fnName, params) => {
          const modifier = fnName === "main" ? "public static void main(String[] args)" : `public static int ${fnName}(${params})`;
          return `${modifier} {`;
        })
        .replace(/\s*return\s+0;\s*\n\}/g, "\n    }");

      if (!output.includes("class ")) {
        const indented = output
          .split("\n")
          .map((line) => (line.trim() ? `    ${line}` : ""))
          .join("\n");
        output = `public class Main {\n${indented}\n}`;
      }
    } else if (targetLang === "python") {
      const fnMatches = [...effectiveSource.matchAll(/(?:int|double|float|string|String|void|auto)\s+([a-zA-Z_]\w*)\s*\(([^)]*)\)\s*\{([\s\S]*?)\}/g)];
      if (fnMatches.length > 0) {
        const pyBlocks = fnMatches.map((match) => {
          const fnName = match[1].replace(/[A-Z]/g, (c, idx) => (idx === 0 ? c.toLowerCase() : `_${c.toLowerCase()}`));
          const rawParams = match[2]
            .split(",")
            .map((p) => p.trim().split(/\s+/).pop())
            .filter(Boolean)
            .join(", ");
          const bodyLines = match[3]
            .split("\n")
            .map((l) => l.trim())
            .filter((l) => l && l !== "return 0;")
            .map((l) => {
              let line = l.replace(/;$/, "");
              line = line.replace(/^(?:int|double|float|String|var|const|let)\s+/, "");
              line = line.replace(/System\.out\.println\((.*)\)/, "print($1)");
              line = line.replace(/console\.log\((.*)\)/, "print($1)");
              line = line.replace(/cout\s*<<\s*(.*?)(\s*<<\s*endl)?$/, (_, expr) => `print(${expr.replace(/\s*<<\s*/g, " + ")})`);
              return `    ${line}`;
            });
          return `def ${fnName}(${rawParams}):\n${bodyLines.join("\n") || "    pass"}`;
        });
        output = `${pyBlocks.join("\n\n")}\n\nif __name__ == "__main__":\n    main()`;
      } else {
        output = `# التحويل التلقائي المبدئي إلى Python\n${effectiveSource.replace(/;/g, "")}`;
      }
    } else if (targetLang === "javascript") {
      output = effectiveSource
        .replace(/#include\s*<[^>]+>\s*/g, "")
        .replace(/using\s+namespace\s+std;\s*/g, "")
        .replace(/public\s+class\s+\w+\s*\{([\s\S]*)\}\s*$/, "$1")
        .replace(/public\s+static\s+(?:int|void|String|double)\s+main\([^)]*\)\s*\{/g, "function main() {")
        .replace(/(?:public\s+static\s+)?(?:int|double|float|void|String)\s+([a-zA-Z_]\w*)\s*\(([^)]*)\)\s*\{/g, (_, fn, args) => {
          const cleanArgs = args
            .split(",")
            .map((a) => a.trim().split(/\s+/).pop())
            .filter(Boolean)
            .join(", ");
          return `function ${fn}(${cleanArgs}) {`;
        })
        .replace(/\b(?:int|double|float|long)\s+([a-zA-Z_]\w*\s*=)/g, "let $1")
        .replace(/System\.out\.println\((.*)\);/g, "console.log($1);")
        .replace(/cout\s*<<\s*([^;\n]+)\s*<<\s*endl\s*;/g, (_, expr) => `console.log(${expr.replace(/\s*<<\s*/g, " + ")});`)
        .replace(/\s*return\s+0;\s*\n\}/g, "\n}")
        .trim();

      if (output.includes("function main()") && !/main\(\)\s*;?\s*$/.test(output)) {
        output += "\n\nmain();";
      }
    } else {
      output = `// تحويل مبدئي من ${sourceLang.toUpperCase()} إلى ${targetLang.toUpperCase()}\n${effectiveSource}`;
    }

    return {
      convertedCode: output,
      ...buildAnalysis(sourceLang, targetLang)
    };
  }

  window.CodeTranslator = {
    getSampleCode,
    convertCode
  };
})();