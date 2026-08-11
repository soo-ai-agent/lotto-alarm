const { withDangerousMod } = require('@expo/config-plugins');
const fs = require('fs');
const path = require('path');

/**
 * RN 0.76 이 안고 있는 fmt 11.0.2 는 Xcode 16.3+ 의 clang 에서 컴파일이 깨진다
 * ("call to consteval function ... is not a constant expression").
 *
 * fmt 헤더가 FMT_USE_CONSTEVAL 을 조건 없이 재정의해 매크로로는 끌 수 없다.
 * 대신 fmt 파드만 C++17 로 낮추면 `FMT_CPLUSPLUS < 201709L` 분기를 타 consteval 이 꺼진다.
 * 다른 파드는 C++20 그대로다.
 *
 * post_install **끝**에 넣어야 한다 — 앞에 두면 react_native_post_install 이 덮어쓴다.
 * ios/ 는 prebuild 가 다시 만들기 때문에 Podfile 을 직접 고치면 날아간다. 그래서 플러그인이다.
 * SDK 를 올려 fmt 11.1 이상이 들어오면 이 파일과 app.json 의 등록을 함께 지운다.
 */
const ANCHOR = `          config.build_settings['CODE_SIGNING_ALLOWED'] = 'NO'
        end
      end
    end
  end`;

const PATCH = `          config.build_settings['CODE_SIGNING_ALLOWED'] = 'NO'
        end
      end
    end

    # fmt 11.0.2 는 Xcode 16.3+ clang 에서 consteval 로 컴파일이 깨진다 (plugins/withFmtConstevalFix.js)
    installer.pods_project.targets.each do |target|
      next unless target.name == 'fmt'
      target.build_configurations.each do |build_configuration|
        build_configuration.build_settings['CLANG_CXX_LANGUAGE_STANDARD'] = 'c++17'
      end
    end
  end`;

module.exports = function withFmtConstevalFix(config) {
  return withDangerousMod(config, [
    'ios',
    (modConfig) => {
      const podfile = path.join(modConfig.modRequest.platformProjectRoot, 'Podfile');
      const contents = fs.readFileSync(podfile, 'utf8');

      if (contents.includes("target.name == 'fmt'")) return modConfig;
      if (!contents.includes(ANCHOR)) {
        throw new Error('Podfile 의 post_install 끝을 찾지 못했다 — withFmtConstevalFix 를 갱신해야 한다');
      }

      fs.writeFileSync(podfile, contents.replace(ANCHOR, PATCH));
      return modConfig;
    },
  ]);
};
