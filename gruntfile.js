module.exports = function(grunt) {
    grunt.initConfig({
        pkg: grunt.file.readJSON('package.json'),

        less : {
            development: {
                files: {
                    "dist/styles/main.css" : "src/styles/main.less"
                }
            }
        },
        uglify: {
            my_target: {
                files: {
                    'dist/scripts/conversor.min.js': ['src/scripts/conversor.js']
                }
            }
        },
        copy: {
            html: {
                expand: true,
                cwd: 'src/',
                src: 'index.html',
                dest: 'dist',
            },
        }
    });

    grunt.loadNpmTasks('grunt-contrib-less');
    grunt.loadNpmTasks('grunt-contrib-uglify');
    grunt.loadNpmTasks('grunt-contrib-copy');

    grunt.registerTask('default', ['less', 'uglify', 'copy']);
};

